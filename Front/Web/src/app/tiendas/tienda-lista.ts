import { Component, inject, OnInit, signal } from '@angular/core';
import { Tienda } from './tienda';
import { TiendaService } from './tienda-service';
import {RouterLink} from "@angular/router";
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { switchMap } from 'rxjs';
import { Avisos } from '../avisos/avisos';
@Component({
  selector: 'app-tienda-lista',
  templateUrl: './tienda-lista.html',
  imports: [RouterLink, MatButtonModule, MatTableModule]
})
export class TiendaLista implements OnInit {
  private readonly servicio = inject(TiendaService);

  protected readonly tiendas = signal<Tienda[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly columnas = ['sucursal', 'direccion', 'acciones'];
  private readonly avisos = inject(Avisos);
  ngOnInit() {
    this.servicio.listar().subscribe({
      next: tiendas => {
        this.tiendas.set(tiendas);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las tiendas');
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(tienda: Tienda) {
    this.avisos
      .confirmar(`¿Eliminar la tienda ${tienda.sucursal}?`)
      .pipe(switchMap(() => this.servicio.eliminar(tienda.id)))
      .subscribe({
        next: () => {
          this.tiendas.update(lista => lista.filter(t => t.id !== tienda.id));
          this.avisos.avisar('Tienda eliminada');
        },
        error: () => this.avisos.avisar('No se pudo eliminar la tienda'),
      });
  }
}
