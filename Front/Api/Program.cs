using Microsoft.EntityFrameworkCore;
using Mlg.Business.Articulos;
using Mlg.Data;
using Mlg.Business.Tiendas;
using Microsoft.AspNetCore.Identity;
using Mlg.Business.Clientes;
using Mlg.Entities;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<TiendaDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Tienda")));
builder.Services.AddScoped<ITiendaService, TiendaService>();
builder.Services.AddScoped<IArticuloService, ArticuloService>();
builder.Services.AddScoped<IClienteService, ClienteService>();
builder.Services.AddSingleton<IPasswordHasher<Cliente>, PasswordHasher<Cliente>>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
