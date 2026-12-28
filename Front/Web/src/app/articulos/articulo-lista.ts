import { Component, inject, OnInit, signal } from '@angular/core';
import { Articulo } from './articulo';
import { ArticuloService } from './articulo-service';
import {RouterLink} from "@angular/router";
import {CurrencyPipe} from "@angular/common";
import {HttpErrorResponse} from "@angular/common/http";

@Component({
  selector: 'app-articulo-lista',
  templateUrl: './articulo-lista.html',
  imports: [RouterLink, CurrencyPipe]
})
export class ArticuloLista implements OnInit {
  private readonly servicio = inject(ArticuloService);

  protected readonly articulos = signal<Articulo[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: articulos => {
        this.articulos.set(articulos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los articulos');
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(articulo: Articulo) {
    if (!confirm(`¿Eliminar la articulo ${articulo.codigo}?`)) return;

    this.servicio.eliminar(articulo.id).subscribe({
      next: () => this.articulos.update(lista => lista.filter(t => t.id !== articulo.id)),
      error: (e: HttpErrorResponse) => alert(e.error?.detail ?? 'No se pudo eliminar el artículo'),
    });
  }
}
