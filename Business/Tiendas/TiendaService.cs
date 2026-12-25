using Microsoft.EntityFrameworkCore;
using Mlg.Data;
using Mlg.Entities;

namespace Mlg.Business.Tiendas;

public class TiendaService(TiendaDbContext db) : ITiendaService
{
    public Task<List<TiendaDto>> ListarAsync() =>
        db.Tiendas
            .OrderBy(t => t.Sucursal)
            .Select(t => new TiendaDto(t.Id, t.Sucursal, t.Direccion))
            .ToListAsync();

    public Task<TiendaDto?> ObtenerAsync(int id) =>
        db.Tiendas
            .Where(t => t.Id == id)
            .Select(t => new TiendaDto(t.Id, t.Sucursal, t.Direccion))
            .FirstOrDefaultAsync();

    public async Task<TiendaDto> CrearAsync(GuardarTiendaDto dto)
    {
        var tienda = new Tienda { Sucursal = dto.Sucursal, Direccion = dto.Direccion };
        db.Tiendas.Add(tienda);
        await db.SaveChangesAsync();
        return new TiendaDto(tienda.Id, tienda.Sucursal, tienda.Direccion);
    }
    
    public async Task<bool> ActualizarAsync(int id, GuardarTiendaDto dto)
    {
        var tienda = await db.Tiendas.FindAsync(id);
        if (tienda is null) return false;
        tienda.Sucursal = dto.Sucursal;
        tienda.Direccion = dto.Direccion;
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> EliminarAsync(int id)
    {
        var tienda = await db.Tiendas.FindAsync(id);
        if (tienda is null) return false;
        db.Tiendas.Remove(tienda);
        await db.SaveChangesAsync();
        return true;
    }
}