# Tienda MLG

tienda en línea con ASP.NET Core y Angular.

## Funcionalidad

- CRUD de tiendas, artículos y clientes
- Relación artículo–tienda y cliente–artículo, ambas con fecha
- Registro e inicio de sesión de clientes con JWT
- Catálogo, carrito de compras e historial "Mis compras"

## Tecnologías

.NET 10, Entity Framework Core 10, SQL Server, Angular 22 y Angular Material.

## Estructura

| Carpeta | Contenido                              |
|---|----------------------------------------|
| `Entities` | Entidades del dominio                  |
| `Data` | `DbContext`, migraciones y Script SQL |
| `Business` | Reglas de negocio, servicios y DTOs    |
| `Front/Api` | API REST                               |
| `Front/Web` | Aplicación Angular                     |

Dependencias: `Front → Business → Data → Entities`.

## Requisitos

- SDK de .NET 10
- SQL Server
- Node.js 24

## Cómo ejecutarlo

Todos los comandos parten de la raíz del proyecto.

### 1. Base de datos

La conexión está en `Front/Api/appsettings.json` y usa `localhost` con autenticación de Windows. si la instancia es otra hay que cambiarla.

Ejecuta `Data/bdscript.sql` en SSMS o DBeaver. Crea la base, las tablas y los datos de ejemplo.

### 2. Clave para firmar los tokens

No se incluye en el repositorio y, sin ella, la API no arranca. En PowerShell:

```powershell
dotnet user-secrets set "Jwt:Key" ([guid]::NewGuid().ToString("N") + [guid]::NewGuid().ToString("N")) --project Front/Api
```

### 3. API

```powershell
dotnet run --project Front/Api --launch-profile http
```

Queda en `http://localhost:5260`.

### 4. Aplicación web

En otra terminal:

```powershell
cd Front/Web
npm ci
npm start
```

Abre `http://localhost:4200` y crea una cuenta en **Iniciar sesión → Crear cuenta**.

## Decisiones

- **Capas:** la API y Angular forman la capa Front; las reglas de negocio están en Business.
- **Stock por artículo:** es global y no por tienda.
- **Compra segura:** el stock se descuenta y la compra se registra en una sola transacción, sin vender más de lo disponible aunque haya compras simultáneas.
- **Precio histórico:** cada compra guarda el precio pagado, que siempre se toma de la base de datos.
- **Contraseñas:** se guardan como hash, nunca en texto plano.
- **Permisos:** cada cliente solo puede editar o eliminar su propia cuenta. cualquier cliente con sesión puede administrar tiendas y artículos.