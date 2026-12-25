namespace Mlg.Entities;

public class ClienteArticulo
{
    public int Id { get; set; }
    public int ClienteId { get; set; }
    public Cliente Cliente { get; set; } = null!;
    public int ArticuloId { get; set; }
    public Articulo Articulo { get; set; } = null!;
    public decimal PrecioUnitario { get; set; }
    public DateTime Fecha { get; set; }
    public int Cantidad { get; set; }
    
}