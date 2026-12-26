namespace Mlg.Business.Clientes;

public interface IClienteService
{
    Task<List<ClienteDto>> ListarAsync();
    Task<ClienteDto?> ObtenerAsync(int id);
    Task<bool> EmailEnUsoAsync(string email, int id = 0);
    Task<ClienteDto> CrearAsync(CrearClienteDto dto);
    Task<bool> ActualizarAsync(int id, ActualizarClienteDto dto);
    Task<bool> TieneComprasAsync(int id);
    Task<bool> EliminarAsync(int id);
    Task<ClienteDto?> ValidarCredencialesAsync(string email, string password);
}