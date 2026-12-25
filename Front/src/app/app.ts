import {Component, computed, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly cantidad = signal(0);
  protected readonly precio= 150;
  protected readonly total = computed(() => this.cantidad() * this.precio);

  protected agregar() {
    this.cantidad.update(c => c + 1);
  }

  protected quitar() {
    if(this.cantidad() > 0)
      this.cantidad.update(c => c - 1);
  }
}
