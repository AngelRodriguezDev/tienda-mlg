import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Cliente } from '../auth/sesion';

export type ActualizarCliente = Omit<Cliente, 'id'>;

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/clientes';

  listar() {
    return this.http.get<Cliente[]>(this.url);
  }

  obtener(id: number) {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  }

  actualizar(id: number, datos: ActualizarCliente) {
    return this.http.put<void>(`${this.url}/${id}`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
