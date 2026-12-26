import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {RouterLink} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from './auth/auth-service';
import {Router} from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected salir() {
    this.auth.salir();
    this.router.navigate(['/login']);
  }
}
