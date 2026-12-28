import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth-service';
import { ClienteService } from './cliente-service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-cliente-form',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './cliente-form.html',
})
export class ClienteForm implements OnInit {
  readonly id = input(0, { transform: numberAttribute });

  private readonly fb = inject(FormBuilder);
  private readonly servicio = inject(ClienteService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly guardando = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    apellidos: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.required, Validators.maxLength(250)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
  });

  ngOnInit() {
    this.servicio.obtener(this.id()).subscribe({
      next: cliente => this.form.patchValue(cliente),
      error: () => this.error.set('No se encontró el cliente'),
    });
  }

  protected guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set('');

    const datos = this.form.getRawValue();
    this.servicio.actualizar(this.id(), datos).subscribe({
      next: () => {
        this.auth.actualizarCliente({ id: this.id(), ...datos });
        this.router.navigate(['/clientes']);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(
          e.status === 403
            ? 'Solo puedes editar tu propia cuenta'
            : (e.error?.detail ?? 'No se pudo guardar'),
        );
        this.guardando.set(false);
      },
    });
  }
}
