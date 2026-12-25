using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mlg.Data.Migrations
{
    /// <inheritdoc />
    public partial class RestringirBorradoCompras : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ClienteArticulos_Articulos_ArticuloId",
                table: "ClienteArticulos");

            migrationBuilder.DropForeignKey(
                name: "FK_ClienteArticulos_Clientes_ClienteId",
                table: "ClienteArticulos");

            migrationBuilder.AddForeignKey(
                name: "FK_ClienteArticulos_Articulos_ArticuloId",
                table: "ClienteArticulos",
                column: "ArticuloId",
                principalTable: "Articulos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_ClienteArticulos_Clientes_ClienteId",
                table: "ClienteArticulos",
                column: "ClienteId",
                principalTable: "Clientes",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ClienteArticulos_Articulos_ArticuloId",
                table: "ClienteArticulos");

            migrationBuilder.DropForeignKey(
                name: "FK_ClienteArticulos_Clientes_ClienteId",
                table: "ClienteArticulos");

            migrationBuilder.AddForeignKey(
                name: "FK_ClienteArticulos_Articulos_ArticuloId",
                table: "ClienteArticulos",
                column: "ArticuloId",
                principalTable: "Articulos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ClienteArticulos_Clientes_ClienteId",
                table: "ClienteArticulos",
                column: "ClienteId",
                principalTable: "Clientes",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
