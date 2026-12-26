using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using Mlg.Business.Clientes;

namespace Mlg.Api.Auth;

public class TokenService(IConfiguration config)
{
    public string Crear(ClienteDto cliente)
    {
        var llave = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["Jwt:Key"]!));

        return new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
        {
            Issuer = config["Jwt:Issuer"],
            Audience = config["Jwt:Audience"],
            Subject = new ClaimsIdentity([
                new Claim("sub", cliente.Id.ToString()),
                new Claim("name", cliente.Nombre)
            ]),
            Expires = DateTime.UtcNow.AddHours(2),
            SigningCredentials = new SigningCredentials(llave, SecurityAlgorithms.HmacSha256)
        });
    }
}