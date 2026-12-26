export interface Articulo {
  id: number;
  codigo: string;
  descripcion: string;
  precio: number;
  imagen?: string | null;
  stock: number;
  tiendaIds: number[];
}

export type GuardarArticulo = Omit<Articulo, 'id'>;
