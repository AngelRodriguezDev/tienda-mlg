import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {AuthService} from '../auth/auth-service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './registro.html',
})
export class Registro {
  readonly volver = input<string>();

  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly enviando = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    apellidos: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.required, Validators.maxLength(250)]],
    email: ['', [Validators.required, Validators.maxLength(200), Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enviando.set(true);
    this.error.set('');

    this.auth.registrar(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl(this.volver() ?? '/login'),
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.detail ?? 'No se pudo registrar');
        this.enviando.set(false);
      },
    });
  }
}
