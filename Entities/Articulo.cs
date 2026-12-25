namespace Mlg.Entities;

public class Articulo
{
    public int Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descripcion { get; set; } = string.Empty;
    public decimal Precio { get; set; }
    public string? Imagen { get; set; }
    public int Stock { get; set; }

    public ICollection<ArticuloTienda> ArticuloTiendas { get; set; } = [];
    public ICollection<ClienteArticulo> ClienteArticulos { get; set; } = [];
}