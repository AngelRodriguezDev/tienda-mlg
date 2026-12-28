import { Component, inject, OnInit, signal } from '@angular/core';
import { Cliente } from '../auth/sesion';
import { ClienteService } from './cliente-service';
import {RouterLink} from "@angular/router";
import {HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {AuthService} from "../auth/auth-service";
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { switchMap } from 'rxjs';
import { Avisos } from '../avisos/avisos';
@Component({
  selector: 'app-cliente-lista',
  templateUrl: './cliente-lista.html',
  imports: [RouterLink, MatButtonModule, MatTableModule]
})
export class ClienteLista implements OnInit {
  private readonly servicio = inject(ClienteService);

  protected readonly clientes = signal<Cliente[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly columnas = ['nombre', 'email', 'direccion', 'acciones'];
  private readonly avisos = inject(Avisos);

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: clientes => {
        this.clientes.set(clientes);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las clientes');
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(cliente: Cliente) {
    this.avisos
      .confirmar('¿Eliminar tu cuenta? No se puede deshacer.')
      .pipe(switchMap(() => this.servicio.eliminar(cliente.id)))
      .subscribe({
        next: () => {
          this.auth.salir();
          this.router.navigate(['/login']);
          this.avisos.avisar('Cuenta eliminada');
        },
        error: (e: HttpErrorResponse) => this.avisos.avisar(e.error?.detail ?? 'No se pudo eliminar la cuenta'),
      });
  }
}
