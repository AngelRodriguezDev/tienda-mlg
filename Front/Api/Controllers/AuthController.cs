using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Mlg.Api.Auth;
using Mlg.Business.Clientes;

namespace Mlg.Api.Controllers;

public record LoginDto([Required] string Email, [Required] string Password);
public record SesionDto(string Token, ClienteDto Cliente);

[ApiController]
[Route("api/auth")]
public class AuthController(IClienteService servicio, TokenService tokens) : ControllerBase
{
    [HttpPost("login")]
    public async Task<ActionResult<SesionDto>> Login(LoginDto dto)
    {
        var cliente = await servicio.ValidarCredencialesAsync(dto.Email, dto.Password);
        if (cliente is null)
            return Problem("Correo o contraseña incorrectos", statusCode: 401);

        return new SesionDto(tokens.Crear(cliente), cliente);
    }
}