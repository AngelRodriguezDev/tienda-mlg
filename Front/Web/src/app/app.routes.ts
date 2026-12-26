import {Routes} from '@angular/router';
import {TiendaLista} from './tiendas/tienda-lista';
import {TiendaForm} from './tiendas/tienda-form';
import {ArticuloForm} from './articulos/articulo-form';
import {ArticuloLista} from './articulos/articulo-lista';

export const routes: Routes = [
  {path: '', redirectTo: 'tiendas', pathMatch: 'full'},
  {path: 'tiendas', component: TiendaLista},
  {path: 'tiendas/nueva', component: TiendaForm},
  {path: 'tiendas/:id/editar', component: TiendaForm},
  {path: 'articulos', component: ArticuloLista},
  {path: 'articulos/nuevo', component: ArticuloForm},
  {path: 'articulos/:id/editar', component: ArticuloForm},
];
