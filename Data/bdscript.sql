IF DB_ID(N'TiendaMlg') IS NULL
    CREATE DATABASE TiendaMlg;
GO

USE TiendaMlg;
GO

IF OBJECT_ID(N'[__EFMigrationsHistory]') IS NULL
BEGIN
CREATE TABLE [__EFMigrationsHistory] (
    [MigrationId] nvarchar(150) NOT NULL,
    [ProductVersion] nvarchar(32) NOT NULL,
    CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    );
END;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE TABLE [Articulos] (
    [Id] int NOT NULL IDENTITY,
    [Codigo] nvarchar(450) NOT NULL,
    [Descripcion] nvarchar(max) NOT NULL,
    [Precio] decimal(18,2) NOT NULL,
    [Imagen] nvarchar(max) NULL,
    [Stock] int NOT NULL,
    CONSTRAINT [PK_Articulos] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE TABLE [Clientes] (
    [Id] int NOT NULL IDENTITY,
    [Nombre] nvarchar(max) NOT NULL,
    [Apellidos] nvarchar(max) NOT NULL,
    [Direccion] nvarchar(max) NOT NULL,
    [Email] nvarchar(450) NOT NULL,
    [PasswordHash] nvarchar(max) NOT NULL,
    CONSTRAINT [PK_Clientes] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE TABLE [Tiendas] (
    [Id] int NOT NULL IDENTITY,
    [Sucursal] nvarchar(max) NOT NULL,
    [Direccion] nvarchar(max) NOT NULL,
    CONSTRAINT [PK_Tiendas] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE TABLE [ClienteArticulos] (
    [Id] int NOT NULL IDENTITY,
    [ClienteId] int NOT NULL,
    [ArticuloId] int NOT NULL,
    [PrecioUnitario] decimal(18,2) NOT NULL,
    [Fecha] datetime2 NOT NULL,
    [Cantidad] int NOT NULL,
    CONSTRAINT [PK_ClienteArticulos] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_ClienteArticulos_Articulos_ArticuloId] FOREIGN KEY ([ArticuloId]) REFERENCES [Articulos] ([Id]) ON DELETE CASCADE,
    CONSTRAINT [FK_ClienteArticulos_Clientes_ClienteId] FOREIGN KEY ([ClienteId]) REFERENCES [Clientes] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE TABLE [ArticuloTiendas] (
    [ArticuloId] int NOT NULL,
    [TiendaId] int NOT NULL,
    [Fecha] datetime2 NOT NULL,
     CONSTRAINT [PK_ArticuloTiendas] PRIMARY KEY ([ArticuloId], [TiendaId]),
    CONSTRAINT [FK_ArticuloTiendas_Articulos_ArticuloId] FOREIGN KEY ([ArticuloId]) REFERENCES [Articulos] ([Id]) ON DELETE CASCADE,
    CONSTRAINT [FK_ArticuloTiendas_Tiendas_TiendaId] FOREIGN KEY ([TiendaId]) REFERENCES [Tiendas] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE UNIQUE INDEX [IX_Articulos_Codigo] ON [Articulos] ([Codigo]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE INDEX [IX_ArticuloTiendas_TiendaId] ON [ArticuloTiendas] ([TiendaId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE INDEX [IX_ClienteArticulos_ArticuloId] ON [ClienteArticulos] ([ArticuloId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE INDEX [IX_ClienteArticulos_ClienteId] ON [ClienteArticulos] ([ClienteId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
CREATE UNIQUE INDEX [IX_Clientes_Email] ON [Clientes] ([Email]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225172353_Inicial'
)
BEGIN
INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
VALUES (N'20261225172353_Inicial', N'10.0.16');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225173103_RestringirBorradoCompras'
)
BEGIN
ALTER TABLE [ClienteArticulos] DROP CONSTRAINT [FK_ClienteArticulos_Articulos_ArticuloId];
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225173103_RestringirBorradoCompras'
)
BEGIN
ALTER TABLE [ClienteArticulos] DROP CONSTRAINT [FK_ClienteArticulos_Clientes_ClienteId];
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225173103_RestringirBorradoCompras'
)
BEGIN
ALTER TABLE [ClienteArticulos] ADD CONSTRAINT [FK_ClienteArticulos_Articulos_ArticuloId] FOREIGN KEY ([ArticuloId]) REFERENCES [Articulos] ([Id]) ON DELETE NO ACTION;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225173103_RestringirBorradoCompras'
)
BEGIN
ALTER TABLE [ClienteArticulos] ADD CONSTRAINT [FK_ClienteArticulos_Clientes_ClienteId] FOREIGN KEY ([ClienteId]) REFERENCES [Clientes] ([Id]) ON DELETE NO ACTION;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261225173103_RestringirBorradoCompras'
)
BEGIN
INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
VALUES (N'20261225173103_RestringirBorradoCompras', N'10.0.16');
END;

COMMIT;
GO

SET NOCOUNT ON;
SET XACT_ABORT ON;

IF EXISTS (SELECT 1 FROM Tiendas) OR EXISTS (SELECT 1 FROM Articulos)
BEGIN
    PRINT N'La base ya tiene datos: no se insertó nada.';
    RETURN;
END;

BEGIN TRANSACTION;

INSERT INTO Tiendas (Sucursal, Direccion) VALUES
                                              (N'Centro', N'Av. Juárez 10'),
                                              (N'Sur', N'Av. Insurgentes Sur 1200');

INSERT INTO Articulos (Codigo, Descripcion, Precio, Imagen, Stock) VALUES
                                                                       (N'TAZA-01', N'Taza de cerámica', 99.50, NULL, 20),
                                                                       (N'LIBRETA-01', N'Libreta profesional', 65.00, NULL, 50),
                                                                       (N'MOCHILA-01', N'Mochila para laptop', 749.00, NULL, 5),
                                                                       (N'TERMO-01', N'Termo de acero', 289.90, NULL, 0);

INSERT INTO ArticuloTiendas (ArticuloId, TiendaId, Fecha)
SELECT a.Id, t.Id, SYSUTCDATETIME()
FROM Articulos a
         CROSS JOIN Tiendas t
WHERE t.Sucursal = N'Centro' OR a.Codigo IN (N'TAZA-01', N'MOCHILA-01');

COMMIT TRANSACTION;
PRINT N'Datos de ejemplo insertados.';