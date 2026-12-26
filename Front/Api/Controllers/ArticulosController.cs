using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mlg.Business.Articulos;

namespace Mlg.Api.Controllers;

[ApiController]
[Route("api/articulos")]
[Authorize]
public class ArticulosController(IArticuloService servicio) : ControllerBase
{
    
    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<List<ArticuloDto>>> Listar()
    {
        var articulos = await servicio.ListarAsync();
        return Ok(articulos);
    }
    
    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<ActionResult<ArticuloDto>> Obtener(int id)
    {
        var articulo = await servicio.ObtenerAsync(id);
        return articulo is not null ? Ok(articulo) : NotFound();
    }

    [HttpPost]
    public async Task<ActionResult<ArticuloDto>> Crear(GuardarArticuloDto dto)
    {
        var error = await servicio.ValidarAsync(dto);
        if (error is not null) return Problem(error, statusCode: 400);

        var articulo = await servicio.CrearAsync(dto);
        return CreatedAtAction(nameof(Obtener), new { id = articulo.Id }, articulo);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, GuardarArticuloDto dto)
    {
        var error = await servicio.ValidarAsync(dto, id);
        if (error is not null) return Problem(error, statusCode: 400);

        return await servicio.ActualizarAsync(id, dto) ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        if (await servicio.TieneComprasAsync(id))
            return Problem("No se puede eliminar: el artículo tiene compras", statusCode: 409);

        return await servicio.EliminarAsync(id) ? NoContent() : NotFound();
    }
}