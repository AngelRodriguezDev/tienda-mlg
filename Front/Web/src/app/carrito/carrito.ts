import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService } from './carrito-service';

@Component({
  selector: 'app-carrito',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrito.html',
})
export class Carrito {
  protected readonly carrito = inject(CarritoService);

  protected readonly comprando = signal(false);
  protected readonly comprado = signal(false);
  protected readonly error = signal('');

  protected comprar() {
    this.comprando.set(true);
    this.error.set('');

    this.carrito.comprar().subscribe({
      next: () => {
        this.comprado.set(true);
        this.comprando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.detail ?? 'No se pudo completar la compra');
        this.comprando.set(false);
      },
    });
  }
}
