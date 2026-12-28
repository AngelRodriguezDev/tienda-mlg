import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { filter } from 'rxjs';
import { Confirmar } from './confirmar';

@Injectable({ providedIn: 'root' })
export class Avisos {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  confirmar(mensaje: string) {
    return this.dialog
      .open<Confirmar, string, boolean>(Confirmar, { data: mensaje })
      .afterClosed()
      .pipe(filter(acepto => acepto === true));
  }

  avisar(mensaje: string) {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 4000 });
  }
}
