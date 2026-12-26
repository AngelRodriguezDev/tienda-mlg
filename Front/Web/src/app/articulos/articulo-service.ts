import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {GuardarArticulo, Articulo} from './articulo';

@Injectable({ providedIn: 'root' })
export class ArticuloService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/articulos';
  listar() {
    return this.http.get<Articulo[]>(this.url);
  }
  crear(datos: GuardarArticulo) {
    return this.http.post<Articulo>(this.url, datos);
  }

  obtener(id: number) {
    return this.http.get<Articulo>(`${this.url}/${id}`);
  }

  actualizar(id: number, datos: GuardarArticulo) {
    return this.http.put<void>(`${this.url}/${id}`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

}
