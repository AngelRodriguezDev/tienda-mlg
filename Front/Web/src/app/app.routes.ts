import {Routes} from '@angular/router';
import {authGuard} from './auth/auth-guard';
import {Catalogo} from './catalogo/catalogo';

export const routes: Routes = [
  {path: '', redirectTo: 'catalogo', pathMatch: 'full'},
  {path: 'catalogo', component: Catalogo},
  {path: 'carrito', loadComponent: () => import('./carrito/carrito').then(m => m.Carrito), canActivate: [authGuard]},
  {path: 'tiendas', loadComponent: () => import('./tiendas/tienda-lista').then(m => m.TiendaLista)},
  {path: 'tiendas/nueva', loadComponent: () => import('./tiendas/tienda-form').then(m => m.TiendaForm), canActivate: [authGuard]},
  {path: 'tiendas/:id/editar', loadComponent: () => import('./tiendas/tienda-form').then(m => m.TiendaForm), canActivate: [authGuard]},
  {path: 'articulos', loadComponent: () => import('./articulos/articulo-lista').then(m => m.ArticuloLista)},
  {path: 'articulos/nuevo', loadComponent: () => import('./articulos/articulo-form').then(m => m.ArticuloForm), canActivate: [authGuard]},
  {path: 'articulos/:id/editar', loadComponent: () => import('./articulos/articulo-form').then(m => m.ArticuloForm), canActivate: [authGuard]},
  {path: 'login', loadComponent: () => import('./auth/login').then(m => m.Login)},
  {path: 'registro', loadComponent: () => import('./registro/registro').then(m => m.Registro)},
  {path: 'clientes', loadComponent: () => import('./clientes/cliente-lista').then(m => m.ClienteLista), canActivate: [authGuard]},
  {path: 'clientes/:id/editar', loadComponent: () => import('./clientes/cliente-form').then(m => m.ClienteForm), canActivate: [authGuard]},
  {path: 'compras', loadComponent: () => import('./compras/compra-lista').then(m => m.CompraLista), canActivate: [authGuard]},
];
