import { Component, inject, OnInit, signal } from '@angular/core';
import { Articulo } from './articulo';
import { ArticuloService } from './articulo-service';
import {RouterLink} from "@angular/router";
import {CurrencyPipe} from "@angular/common";
import {HttpErrorResponse} from "@angular/common/http";
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { switchMap } from 'rxjs';
import { Avisos } from '../avisos/avisos';
@Component({
  selector: 'app-articulo-lista',
  templateUrl: './articulo-lista.html',
  imports: [RouterLink, CurrencyPipe, MatButtonModule, MatTableModule]
})
export class ArticuloLista implements OnInit {
  private readonly servicio = inject(ArticuloService);

  protected readonly articulos = signal<Articulo[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly columnas = ['codigo', 'descripcion', 'precio', 'stock', 'tiendas', 'acciones'];
  private readonly avisos = inject(Avisos);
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
    this.avisos
      .confirmar(`¿Eliminar el artículo ${articulo.codigo}?`)
      .pipe(switchMap(() => this.servicio.eliminar(articulo.id)))
      .subscribe({
        next: () => {
          this.articulos.update(lista => lista.filter(a => a.id !== articulo.id));
          this.avisos.avisar('Artículo eliminado');
        },
        error: (e: HttpErrorResponse) =>
          this.avisos.avisar(e.error?.detail ?? 'No se pudo eliminar el artículo'),
      });
  }
}
