import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from './shared/services/auth.service';
import { Roles } from './shared/models/roles';

type MenuItem = {
  label: string;
  icon: string;
  route: string;
  rol: number[];
};

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatMenuModule,
    MatSidenavModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
    MatTooltipModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Armarix');
  protected readonly authService = inject(AuthService);
  private readonly breakpointObserver = inject(BreakpointObserver);

  protected readonly isMobile = toSignal(
    this.breakpointObserver
      .observe([Breakpoints.XSmall, Breakpoints.Small])
      .pipe(map((result) => result.matches)),
    { initialValue: false }
  );

  private readonly allMenuItems: MenuItem[] = [
    {
      label: 'Inicio',
      icon: 'home',
      route: 'home',
      rol: [Roles.Administrador, Roles.GestorInventario, Roles.Despachador]
    },
    {
      label: 'Categorías',
      icon: 'category',
      route: 'categorias',
      rol: [Roles.Administrador, Roles.GestorInventario]
    },
    {
      label: 'Prendas',
      icon: 'checkroom',
      route: 'prendas',
      rol: [Roles.Administrador, Roles.GestorInventario]
    },
    {
      label: 'Inventario',
      icon: 'inventory_2',
      route: 'inventario',
      rol: [Roles.Administrador, Roles.GestorInventario]
    },
    {
      label: 'Envíos',
      icon: 'local_shipping',
      route: 'envios',
      rol: [Roles.Administrador, Roles.Despachador]
    },
    {
      label: 'Reportes',
      icon: 'assessment',
      route: 'reportes',
      rol: [Roles.Administrador, Roles.GestorInventario, Roles.Despachador]
    },
    {
      label: 'Usuarios',
      icon: 'group',
      route: 'usuarios',
      rol: [Roles.Administrador]
    }
  ];

  protected readonly menuItems = computed(() => {
    const rol = this.authService.userActualS().rol_id;
    return this.allMenuItems.filter((item) => item.rol.includes(rol));
  });

  loggout(): void {
    this.authService.loggout();
  }
}
