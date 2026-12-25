import { Component, inject, OnInit, signal } from '@angular/core';
import { Tienda } from './tienda';
import { TiendaService } from './tienda-service';

@Component({
  selector: 'app-tienda-lista',
  templateUrl: './tienda-lista.html',
})
export class TiendaLista implements OnInit {
  private readonly servicio = inject(TiendaService);

  protected readonly tiendas = signal<Tienda[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');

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
}
