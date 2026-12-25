import { Routes } from '@angular/router';
import { TiendaLista } from './tiendas/tienda-lista';

export const routes: Routes = [
  { path: '', redirectTo: 'tiendas', pathMatch: 'full' },
  { path: 'tiendas', component: TiendaLista },
];
