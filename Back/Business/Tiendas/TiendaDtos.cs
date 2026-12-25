using System.ComponentModel.DataAnnotations;

namespace Mlg.Business.Tiendas;

public record TiendaDto(int Id, string Sucursal, string Direccion);

public record GuardarTiendaDto(
    [Required, StringLength(100)] string Sucursal,
    [Required, StringLength(250)] string Direccion);