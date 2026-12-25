namespace Mlg.Entities;

public class Tienda
{
    public int Id { get; set; }
    public string Sucursal { get; set; } = string.Empty;
    public string Direccion { get; set; } = string.Empty;

    public ICollection<ArticuloTienda> ArticuloTiendas { get; set; } = [];
    
}