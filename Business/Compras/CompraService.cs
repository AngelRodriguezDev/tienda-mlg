using Microsoft.EntityFrameworkCore;
using Mlg.Data;
using Mlg.Entities;

namespace Mlg.Business.Compras;

public class CompraService(TiendaDbContext db) : ICompraService
{
    public Task<List<CompraDto>> ListarAsync(int clienteId) =>
        db.ClienteArticulos
            .Where(x => x.ClienteId == clienteId)
            .OrderByDescending(x => x.Fecha)
            .Select(x => new CompraDto(
                x.Id, x.Articulo.Descripcion, x.Cantidad,
                x.PrecioUnitario, x.Cantidad * x.PrecioUnitario, DateTime.SpecifyKind(x.Fecha, DateTimeKind.Utc)))
            .ToListAsync();

    public async Task<string?> ComprarAsync(int clienteId, CrearCompraDto dto)
    {
        var items = dto.Items
            .GroupBy(i => i.ArticuloId)
            .Select(g => new { ArticuloId = g.Key, Cantidad = g.Sum(i => i.Cantidad) })
            .OrderBy(i => i.ArticuloId)
            .ToList();
        var fecha = DateTime.UtcNow;

        await using var transaccion = await db.Database.BeginTransactionAsync();

        foreach (var item in items)
        {
            var descontados = await db.Articulos
                .Where(a => a.Id == item.ArticuloId && a.Stock >= item.Cantidad)
                .ExecuteUpdateAsync(s => s.SetProperty(a => a.Stock, a => a.Stock - item.Cantidad));

            var articulo = await db.Articulos.AsNoTracking()
                .FirstOrDefaultAsync(a => a.Id == item.ArticuloId);
            if (articulo is null) return "Uno de los artículos ya no existe";
            if (descontados == 0)
                return $"No hay suficiente stock de {articulo.Descripcion}. Disponibles: {articulo.Stock}";

            db.ClienteArticulos.Add(new ClienteArticulo
            {
                ClienteId = clienteId,
                ArticuloId = articulo.Id,
                Cantidad = item.Cantidad,
                PrecioUnitario = articulo.Precio,
                Fecha = fecha
            });
        }

        await db.SaveChangesAsync();
        await transaccion.CommitAsync();
        return null;
    }
}