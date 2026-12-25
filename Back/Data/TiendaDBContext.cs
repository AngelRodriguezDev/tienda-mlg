using Microsoft.EntityFrameworkCore;
using Mlg.Entities;

namespace Mlg.Data;

public class TiendaDbContext(DbContextOptions<TiendaDbContext> options) : DbContext(options)
{
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Tienda> Tiendas => Set<Tienda>();
    public DbSet<Articulo> Articulos => Set<Articulo>();
    public DbSet<ArticuloTienda> ArticuloTiendas => Set<ArticuloTienda>();
    public DbSet<ClienteArticulo> ClienteArticulos => Set<ClienteArticulo>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Cliente>().HasIndex(c => c.Email).IsUnique();
        modelBuilder.Entity<ArticuloTienda>().HasKey(x => new { x.ArticuloId, x.TiendaId });
        modelBuilder.Entity<Articulo>().Property(a => a.Precio).HasPrecision(18, 2);
        modelBuilder.Entity<Articulo>().HasIndex(a => a.Codigo).IsUnique();
        modelBuilder.Entity<ClienteArticulo>().Property(x => x.PrecioUnitario).HasPrecision(18, 2);
        
        modelBuilder.Entity<ClienteArticulo>()
            .HasOne(x => x.Cliente)
            .WithMany(c => c.ClienteArticulos)
            .HasForeignKey(x => x.ClienteId)
            .OnDelete(DeleteBehavior.Restrict);
        
        modelBuilder.Entity<ClienteArticulo>()
            .HasOne(x => x.Articulo)
            .WithMany(a => a.ClienteArticulos)
            .HasForeignKey(x => x.ArticuloId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}