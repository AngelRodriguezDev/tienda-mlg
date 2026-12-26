import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Cliente, Registro, Sesion } from './sesion';

const CLAVE = 'sesion';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly sesion = signal<Sesion | null>(this.leer());

  readonly cliente = computed(() => this.sesion()?.cliente ?? null);
  readonly token = computed(() => this.sesion()?.token ?? null);

  login(email: string, password: string) {
    return this.http.post<Sesion>('/api/auth/login', { email, password }).pipe(
      tap(sesion => {
        sessionStorage.setItem(CLAVE, JSON.stringify(sesion));
        this.sesion.set(sesion);
      }),
    );
  }

  registrar(datos: Registro) {
    return this.http.post<Cliente>('/api/clientes', datos);
  }

  salir() {
    sessionStorage.removeItem(CLAVE);
    this.sesion.set(null);
  }

  private leer(): Sesion | null {
    const texto = sessionStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : null;
  }
}
