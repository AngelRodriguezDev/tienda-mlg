using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Mlg.Data;
using Mlg.Entities;

namespace Mlg.Business.Articulos;

public class ArticuloService(TiendaDbContext db) : IArticuloService
{
    private static readonly Expression<Func<Articulo, ArticuloDto>> ADto = a => new ArticuloDto(
        a.Id, a.Codigo, a.Descripcion, a.Precio, a.Imagen, a.Stock,
        a.ArticuloTiendas.Select(x => x.TiendaId).ToList());

    public Task<List<ArticuloDto>> ListarAsync() =>
        db.Articulos.OrderBy(a => a.Descripcion).Select(ADto).ToListAsync();

    public Task<ArticuloDto?> ObtenerAsync(int id) =>
        db.Articulos.Where(a => a.Id == id).Select(ADto).FirstOrDefaultAsync();

    public async Task<string?> ValidarAsync(GuardarArticuloDto dto, int id = 0)
    {
        if (await db.Articulos.AnyAsync(a => a.Codigo == dto.Codigo && a.Id != id))
            return "Ya existe un artículo con ese código";

        var ids = dto.TiendaIds.Distinct().ToList();
        if (await db.Tiendas.CountAsync(t => ids.Contains(t.Id)) != ids.Count)
            return "Alguna de las tiendas no existe";

        return null;
    }

    public async Task<ArticuloDto> CrearAsync(GuardarArticuloDto dto)
    {
        var articulo = new Articulo();
        Copiar(dto, articulo);
        db.Articulos.Add(articulo);
        await db.SaveChangesAsync();
        return (await ObtenerAsync(articulo.Id))!;
    }

    public async Task<bool> ActualizarAsync(int id, GuardarArticuloDto dto)
    {
        var articulo = await db.Articulos
            .Include(a => a.ArticuloTiendas)
            .FirstOrDefaultAsync(a => a.Id == id);
        if (articulo is null) return false;

        Copiar(dto, articulo);
        await db.SaveChangesAsync();
        return true;
    }

    public Task<bool> TieneComprasAsync(int id) =>
        db.ClienteArticulos.AnyAsync(x => x.ArticuloId == id);

    public async Task<bool> EliminarAsync(int id)
    {
        var articulo = await db.Articulos.FindAsync(id);
        if (articulo is null) return false;

        db.Articulos.Remove(articulo);
        await db.SaveChangesAsync();
        return true;
    }

    private static void Copiar(GuardarArticuloDto dto, Articulo articulo)
    {
        articulo.Codigo = dto.Codigo;
        articulo.Descripcion = dto.Descripcion;
        articulo.Precio = dto.Precio;
        articulo.Imagen = dto.Imagen;
        articulo.Stock = dto.Stock;

        var quitar = articulo.ArticuloTiendas
            .Where(x => !dto.TiendaIds.Contains(x.TiendaId)).ToList();
        foreach (var relacion in quitar)
            articulo.ArticuloTiendas.Remove(relacion);

        var actuales = articulo.ArticuloTiendas.Select(x => x.TiendaId);
        foreach (var tiendaId in dto.TiendaIds.Except(actuales).ToList())
            articulo.ArticuloTiendas.Add(new ArticuloTienda { TiendaId = tiendaId, Fecha = DateTime.UtcNow });
    }
}