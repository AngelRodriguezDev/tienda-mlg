using Microsoft.EntityFrameworkCore;
using Mlg.Data;
using Mlg.Business.Tiendas;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<TiendaDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Tienda")));
builder.Services.AddScoped<ITiendaService, TiendaService>();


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
