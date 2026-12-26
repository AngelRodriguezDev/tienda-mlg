using Microsoft.AspNetCore.Mvc;
using Mlg.Business.Clientes;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Mlg.Api.Controllers;

[ApiController]
[Route("api/clientes")]
[Authorize]
public class ClientesController(IClienteService servicio) : ControllerBase
{
    
    [HttpGet]
    public async Task<ActionResult<List<ClienteDto>>> Listar()
    {
        var clientes = await servicio.ListarAsync();
        return Ok(clientes);
    }
    
    [HttpGet("{id:int}")]
    public async Task<ActionResult<ClienteDto>> Obtener(int id)
    {
        var cliente = await servicio.ObtenerAsync(id);
        return cliente is not null ? Ok(cliente) : NotFound();
    }

    [HttpPost]
    [AllowAnonymous]
    public async Task<ActionResult<ClienteDto>> Crear(CrearClienteDto dto)
    {
        if (await servicio.EmailEnUsoAsync(dto.Email))
            return Problem("Ya existe un cliente con ese correo", statusCode: 400);

        var cliente = await servicio.CrearAsync(dto);
        return CreatedAtAction(nameof(Obtener), new { id = cliente.Id }, cliente);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, ActualizarClienteDto dto)
    {
        if (User.FindFirstValue("sub") != id.ToString()) return Forbid();
        if (await servicio.EmailEnUsoAsync(dto.Email, id))
            return Problem("Ya existe un cliente con ese correo", statusCode: 400);

        return await servicio.ActualizarAsync(id, dto) ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        if (User.FindFirstValue("sub") != id.ToString()) return Forbid();
        if (await servicio.TieneComprasAsync(id))
            return Problem("No se puede eliminar: el cliente tiene compras", statusCode: 409);

        return await servicio.EliminarAsync(id) ? NoContent() : NotFound();
    }
}