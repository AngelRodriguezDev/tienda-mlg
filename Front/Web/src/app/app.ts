import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {RouterLink} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from './auth/auth-service';
import {Router} from '@angular/router';
import { CarritoService } from './carrito/carrito-service';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
@Component({
  imports: [RouterOutlet, RouterLink, MatBadgeModule, MatButtonModule, MatIconModule, MatMenuModule, MatToolbarModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly carrito = inject(CarritoService);

  protected salir() {
    this.auth.salir();
    this.router.navigate(['/login']);
  }
}
