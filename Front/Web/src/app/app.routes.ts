import {Routes} from '@angular/router';
import {TiendaLista} from './tiendas/tienda-lista';
import {TiendaForm} from './tiendas/tienda-form';
import {ArticuloForm} from './articulos/articulo-form';
import {ArticuloLista} from './articulos/articulo-lista';
import {Login} from './auth/login';
import {Registro} from './registro/registro';
import {authGuard} from './auth/auth-guard';

export const routes: Routes = [
  {path: '', redirectTo: 'tiendas', pathMatch: 'full'},
  {path: 'tiendas', component: TiendaLista},
  {path: 'tiendas/nueva', component: TiendaForm, canActivate: [authGuard]},
  {path: 'tiendas/:id/editar', component: TiendaForm, canActivate: [authGuard]},
  {path: 'articulos', component: ArticuloLista},
  {path: 'articulos/nuevo', component: ArticuloForm, canActivate: [authGuard]},
  {path: 'articulos/:id/editar', component: ArticuloForm, canActivate: [authGuard]},
  {path: 'login', component: Login},
  {path: 'registro', component: Registro},
];
