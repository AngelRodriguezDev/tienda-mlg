export interface Tienda {
  id: number;
  sucursal: string;
  direccion: string;
}

export type GuardarTienda = Omit<Tienda, 'id'>;
