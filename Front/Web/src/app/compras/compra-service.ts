import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Compra {
  id: number;
  articulo: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  fecha: string;
}

@Injectable({ providedIn: 'root' })
export class CompraService {
  private readonly http = inject(HttpClient);

  listar() {
    return this.http.get<Compra[]>('/api/compras');
  }
}
