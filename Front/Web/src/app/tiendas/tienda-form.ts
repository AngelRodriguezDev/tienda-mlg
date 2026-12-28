import {Component, inject, input, numberAttribute, OnInit, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {TiendaService} from './tienda-service';
import {Observable} from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-tienda-form',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './tienda-form.html',
})
export class TiendaForm implements OnInit {
  readonly id = input(0, {transform: numberAttribute});
  private readonly fb = inject(FormBuilder);
  private readonly servicio = inject(TiendaService);
  private readonly router = inject(Router);

  protected readonly guardando = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    sucursal: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.required, Validators.maxLength(250)]],
  });

  ngOnInit() {
    if (!this.id()) return;

    this.servicio.obtener(this.id()).subscribe({
      next: tienda => this.form.patchValue(tienda),
      error: () => this.error.set('No se encontró la tienda'),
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
    const peticion: Observable<unknown> = this.id()
      ? this.servicio.actualizar(this.id(), datos)
      : this.servicio.crear(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/tiendas']),
      error: () => {
        this.error.set('No se pudo guardar la tienda');
        this.guardando.set(false);
      },
    });
  }
}
