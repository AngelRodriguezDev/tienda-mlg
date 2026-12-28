import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Articulo } from '../articulos/articulo';
import { ArticuloService } from '../articulos/articulo-service';
import { CarritoService } from '../carrito/carrito-service';

@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe],
  templateUrl: './catalogo.html',
})
export class Catalogo implements OnInit {
  protected readonly carrito = inject(CarritoService);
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
        this.error.set('No se pudo cargar el catálogo');
        this.cargando.set(false);
      },
    });
  }
}
