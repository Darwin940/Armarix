import { Routes } from '@angular/router';
import { authGuard } from './shared/helpers/guards/auth-guard';
import { Roles } from './shared/models/roles';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.GestorInventario, Roles.Despachador] },
    loadComponent: () => import('./components/home/home').then((m) => m.Home)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.Login)
  },
  {
    path: 'usuarios',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador] },
    loadComponent: () =>
      import('./components/usuarios-component/usuarios-component').then((m) => m.UsuariosComponent)
  },
  {
    path: 'categorias',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.GestorInventario] },
    loadComponent: () =>
      import('./components/categorias-component/categorias-component').then(
        (m) => m.CategoriasComponent
      )
  },
  {
    path: 'prendas',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.GestorInventario] },
    loadComponent: () =>
      import('./components/prendas-component/prendas-component').then((m) => m.PrendasComponent)
  },
  {
    path: 'inventario',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.GestorInventario] },
    loadComponent: () =>
      import('./components/inventario-component/inventario-component').then(
        (m) => m.InventarioComponent
      )
  },
  {
    path: 'envios',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.Despachador] },
    loadComponent: () =>
      import('./components/envios-component/envios-component').then((m) => m.EnviosComponent)
  },
  {
    path: 'reportes',
    canActivate: [authGuard],
    data: { roles: [Roles.Administrador, Roles.GestorInventario, Roles.Despachador] },
    loadComponent: () =>
      import('./components/reportes-component/reportes-component').then((m) => m.ReportesComponent)
  },
  {
    path: '403',
    loadComponent: () =>
      import('./components/error403-component/error403-component').then((m) => m.Error403Component)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/error404-component/error404-component').then((m) => m.Error404Component)
  }
];
