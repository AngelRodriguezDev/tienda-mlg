using System.Linq.Expressions;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Mlg.Data;
using Mlg.Entities;

namespace Mlg.Business.Clientes;

public class ClienteService(TiendaDbContext db, IPasswordHasher<Cliente> hasher) : IClienteService
{
    private static readonly Expression<Func<Cliente, ClienteDto>> ADto = c =>
        new ClienteDto(c.Id, c.Nombre, c.Apellidos, c.Direccion, c.Email);

    public Task<bool> EmailEnUsoAsync(string email, int id = 0)
    {
        var normalizado = Normalizar(email);
        return db.Clientes.AnyAsync(c => c.Email == normalizado && c.Id != id);
    }

    public async Task<ClienteDto> CrearAsync(CrearClienteDto dto)
    {
        var cliente = new Cliente
        {
            Nombre = dto.Nombre,
            Apellidos = dto.Apellidos,
            Direccion = dto.Direccion,
            Email = Normalizar(dto.Email)
        };
        cliente.PasswordHash = hasher.HashPassword(cliente, dto.Password);

        db.Clientes.Add(cliente);
        await db.SaveChangesAsync();
        return (await ObtenerAsync(cliente.Id))!;
    }
    
    public Task<List<ClienteDto>> ListarAsync() =>
        db.Clientes.Select(ADto).ToListAsync();
    
    public Task<ClienteDto?> ObtenerAsync(int id) =>
        db.Clientes.Where(c => c.Id == id).Select(ADto).FirstOrDefaultAsync();
    
    public async Task<bool> ActualizarAsync(int id, ActualizarClienteDto dto)
    {
        var cliente = await db.Clientes.FindAsync(id);
        if (cliente is null) return false;

        cliente.Nombre = dto.Nombre;
        cliente.Apellidos = dto.Apellidos;
        cliente.Direccion = dto.Direccion;
        cliente.Email = Normalizar(dto.Email);
        await db.SaveChangesAsync();
        return true;
    }
    
    public Task<bool> TieneComprasAsync(int id) =>
        db.ClienteArticulos.AnyAsync(c => c.ClienteId == id);
    
    public async Task<bool> EliminarAsync(int id)
    {
        var cliente = await db.Clientes.FindAsync(id);
        if (cliente is null) return false;

        db.Clientes.Remove(cliente);
        await db.SaveChangesAsync();
        return true;
    }
    public async Task<ClienteDto?> ValidarCredencialesAsync(string email, string password)
    {
        var normalizado = Normalizar(email);
        var cliente = await db.Clientes.FirstOrDefaultAsync(c => c.Email == normalizado);
        if (cliente is null) return null;

        var resultado = hasher.VerifyHashedPassword(cliente, cliente.PasswordHash, password);
        return resultado == PasswordVerificationResult.Failed ? null : await ObtenerAsync(cliente.Id);
    }
    
    private static string Normalizar(string email) => email.Trim().ToLowerInvariant();
}