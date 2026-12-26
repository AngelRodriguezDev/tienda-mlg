using System.ComponentModel.DataAnnotations;

namespace Mlg.Business.Articulos;

public record ArticuloDto(
    int Id, string Codigo, string Descripcion, decimal Precio,
    string? Imagen, int Stock, List<int> TiendaIds);

public record GuardarArticuloDto(
    [Required, StringLength(50)] string Codigo,
    [Required, StringLength(250)] string Descripcion,
    [Range(0.01, 9999999)] decimal Precio,
    [StringLength(500)] string? Imagen,
    [Range(0, int.MaxValue)] int Stock,
    [Required] List<int> TiendaIds);