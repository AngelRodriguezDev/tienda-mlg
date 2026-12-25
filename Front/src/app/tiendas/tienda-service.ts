import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Tienda } from './tienda';

@Injectable({ providedIn: 'root' })
export class TiendaService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/tiendas';

  listar() {
    return this.http.get<Tienda[]>(this.url);
  }
}
