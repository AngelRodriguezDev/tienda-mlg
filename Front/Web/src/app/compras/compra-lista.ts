import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import {Compra, CompraService } from './compra-service';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-compra-lista',
  imports: [CurrencyPipe,DatePipe,MatButtonModule,MatTableModule],
  templateUrl: './compra-lista.html',
})
export class CompraLista implements OnInit {
  private readonly servicio = inject(CompraService);

  protected readonly compras = signal<Compra[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly columnas = ['fecha', 'articulo', 'cantidad', 'precio', 'total'];

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: compras => {
        this.compras.set(compras);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar la lista de compras');
        this.cargando.set(false);
      },
    });
  }
}

