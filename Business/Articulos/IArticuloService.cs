namespace Mlg.Business.Articulos;

public interface IArticuloService
{
    Task<List<ArticuloDto>> ListarAsync();
    Task<ArticuloDto?> ObtenerAsync(int id);
    Task<string?> ValidarAsync(GuardarArticuloDto dto, int id = 0);
    Task<ArticuloDto> CrearAsync(GuardarArticuloDto dto);
    Task<bool> ActualizarAsync(int id, GuardarArticuloDto dto);
    Task<bool> TieneComprasAsync(int id);
    Task<bool> EliminarAsync(int id);
}