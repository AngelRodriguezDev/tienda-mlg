using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mlg.Business.Tiendas;

namespace Mlg.Api.Controllers;

[ApiController]
[Route("api/tiendas")]
[Authorize]
public class TiendasController(ITiendaService servicio) : ControllerBase
{
    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<List<TiendaDto>>> Listar() =>
        await servicio.ListarAsync();

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<ActionResult<TiendaDto>> Obtener(int id)
    {
        var tienda = await servicio.ObtenerAsync(id);
        return tienda is null ? NotFound() : tienda;
    }

    [HttpPost]
    public async Task<ActionResult<TiendaDto>> Crear(GuardarTiendaDto dto)
    {
        var tienda = await servicio.CrearAsync(dto);
        return CreatedAtAction(nameof(Obtener), new { id = tienda.Id }, tienda);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, GuardarTiendaDto dto) =>
        await servicio.ActualizarAsync(id, dto) ? NoContent() : NotFound();

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id) =>
        await servicio.EliminarAsync(id) ? NoContent() : NotFound();

}