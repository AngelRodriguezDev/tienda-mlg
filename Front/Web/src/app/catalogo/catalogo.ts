import {CurrencyPipe} from '@angular/common';
import {Component, inject, OnInit, signal} from '@angular/core';
import {Articulo} from '../articulos/articulo';
import {ArticuloService} from '../articulos/articulo-service';
import {CarritoService} from '../carrito/carrito-service';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe, MatButtonModule, MatCardModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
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
