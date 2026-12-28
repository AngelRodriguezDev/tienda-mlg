import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Articulo } from '../articulos/articulo';

export interface ItemCarrito {
  articulo: Articulo;
  cantidad: number;
}

const CLAVE = 'carrito';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private readonly http = inject(HttpClient);
  private readonly _items = signal<ItemCarrito[]>(this.leer());

  readonly items = this._items.asReadonly();
  readonly piezas = computed(() => this.items().reduce((suma, i) => suma + i.cantidad, 0));
  readonly total = computed(() =>
    this.items().reduce((suma, i) => suma + i.cantidad * i.articulo.precio, 0),
  );

  constructor() {
    effect(() => sessionStorage.setItem(CLAVE, JSON.stringify(this._items())));
  }

  cantidadDe(id: number) {
    return this.items().find(i => i.articulo.id === id)?.cantidad ?? 0;
  }

  agregar(articulo: Articulo) {
    const cantidad = this.cantidadDe(articulo.id);
    if (cantidad >= articulo.stock) return;

    if (cantidad === 0) {
      this._items.update(items => [...items, { articulo, cantidad: 1 }]);
    } else {
      this.cambiar(articulo.id, cantidad + 1);
    }
  }

  cambiar(id: number, cantidad: number) {
    if (cantidad < 1) return this.quitar(id);

    this._items.update(items =>
      items.map(i => (i.articulo.id === id ? { ...i, cantidad } : i)),
    );
  }

  quitar(id: number) {
    this._items.update(items => items.filter(i => i.articulo.id !== id));
  }

  comprar() {
    const items = this.items().map(i => ({ articuloId: i.articulo.id, cantidad: i.cantidad }));
    return this.http.post<void>('/api/compras', { items }).pipe(tap(() => this._items.set([])));
  }

  private leer(): ItemCarrito[] {
    const texto = sessionStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : [];
  }
}
