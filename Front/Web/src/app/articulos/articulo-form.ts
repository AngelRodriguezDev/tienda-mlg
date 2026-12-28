import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Tienda } from '../tiendas/tienda';
import { TiendaService } from '../tiendas/tienda-service';
import { ArticuloService } from './articulo-service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
@Component({
  selector: 'app-articulo-form',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './articulo-form.html',
})
export class ArticuloForm implements OnInit {
  readonly id = input(0, { transform: numberAttribute });

  private readonly fb = inject(FormBuilder);
  private readonly servicio = inject(ArticuloService);
  private readonly tiendaService = inject(TiendaService);
  private readonly router = inject(Router);

  protected readonly tiendas = signal<Tienda[]>([]);
  protected readonly guardando = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    codigo: ['', [Validators.required, Validators.maxLength(50)]],
    descripcion: ['', [Validators.required, Validators.maxLength(250)]],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    imagen: ['', Validators.maxLength(500)],
    stock: [0, [Validators.required, Validators.min(0)]],
    tiendaIds: [[] as number[]],
  });

  ngOnInit() {
    this.tiendaService.listar().subscribe({
      next: tiendas => this.tiendas.set(tiendas),
      error: () => this.error.set('No se pudieron cargar las tiendas'),
    });

    if (!this.id()) return;

    this.servicio.obtener(this.id()).subscribe({
      next: articulo => this.form.patchValue({ ...articulo, imagen: articulo.imagen ?? '' }),
      error: () => this.error.set('No se encontró el artículo'),
    });
  }

  protected guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set('');

    const valores = this.form.getRawValue();
    const datos = { ...valores, imagen: valores.imagen || null };
    const peticion: Observable<unknown> = this.id()
      ? this.servicio.actualizar(this.id(), datos)
      : this.servicio.crear(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/articulos']),
      error: (e: HttpErrorResponse) => {
        this.error.set(e.error?.detail ?? 'No se pudo guardar el artículo');
        this.guardando.set(false);
      },
    });
  }
}
