namespace Mlg.Business.Tiendas;

public interface ITiendaService
{
    Task<List<TiendaDto>> ListarAsync();
    Task<TiendaDto?> ObtenerAsync(int id);
    Task<TiendaDto> CrearAsync(GuardarTiendaDto dto);
    Task<bool> ActualizarAsync(int id, GuardarTiendaDto dto);
    Task<bool> EliminarAsync(int id);
}