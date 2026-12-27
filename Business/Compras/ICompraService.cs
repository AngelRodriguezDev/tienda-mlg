namespace Mlg.Business.Compras;

public interface ICompraService
{
    Task<List<CompraDto>> ListarAsync(int clienteId);
    Task<string?> ComprarAsync(int clienteId, CrearCompraDto dto);
}