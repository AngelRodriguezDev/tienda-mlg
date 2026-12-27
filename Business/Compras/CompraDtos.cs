using System.ComponentModel.DataAnnotations;

namespace Mlg.Business.Compras;

public record ItemCompraDto(int ArticuloId, [Range(1, 1000)] int Cantidad);

public record CrearCompraDto([Required, MinLength(1)] List<ItemCompraDto> Items);

public record CompraDto(
    int Id, string Articulo, int Cantidad, decimal PrecioUnitario, decimal Total, DateTime Fecha);