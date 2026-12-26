using System.ComponentModel.DataAnnotations;

namespace Mlg.Business.Clientes;

public record ClienteDto(int Id, string Nombre, string Apellidos, string Direccion, string Email);

public record CrearClienteDto(
    [Required, StringLength(100)] string Nombre,
    [Required, StringLength(100)] string Apellidos,
    [Required, StringLength(250)] string Direccion,
    [Required, EmailAddress, StringLength(200)] string Email,
    [Required, StringLength(100, MinimumLength = 8)] string Password);

public record ActualizarClienteDto(
    [Required, StringLength(100)] string Nombre,
    [Required, StringLength(100)] string Apellidos,
    [Required, StringLength(250)] string Direccion,
    [Required, EmailAddress, StringLength(200)] string Email);