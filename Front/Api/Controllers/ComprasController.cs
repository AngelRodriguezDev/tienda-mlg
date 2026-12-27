using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mlg.Business.Compras;

namespace Mlg.Api.Controllers;

[ApiController]
[Route("api/compras")]
[Authorize]
public class ComprasController(ICompraService servicio) : ControllerBase
{
    private int ClienteId => int.Parse(User.FindFirstValue("sub")!);

    [HttpGet]
    public async Task<ActionResult<List<CompraDto>>> Listar() =>
        await servicio.ListarAsync(ClienteId);

    [HttpPost]
    public async Task<IActionResult> Comprar(CrearCompraDto dto)
    {
        var error = await servicio.ComprarAsync(ClienteId, dto);
        return error is null ? NoContent() : Problem(error, statusCode: 409);
    }
}