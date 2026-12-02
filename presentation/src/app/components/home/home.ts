import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../shared/services/auth.service';
import { ReporteService } from '../../shared/services/reporte.service';
import { Roles } from '../../shared/models/roles';
import {
  EnvioEstadoItem,
  InventarioCategoriaItem,
  RendimientoEnvios,
  StockCriticoItem
} from '../../shared/models/reporte-model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './home.html'
})
export class Home implements OnInit {
  protected readonly authService = inject(AuthService);
  private readonly srvReporte = inject(ReporteService);
  protected readonly Roles = Roles;

  stockCritico = signal<StockCriticoItem[]>([]);
  categoriasResumen = signal<InventarioCategoriaItem[]>([]);
  enviosEstado = signal<EnvioEstadoItem[]>([]);
  rendimiento = signal<RendimientoEnvios | null>(null);

  totalPrendas = computed(() =>
    this.categoriasResumen().reduce((acc, c) => acc + (Number(c.total_prendas) || 0), 0)
  );
  totalUnidades = computed(() =>
    this.categoriasResumen().reduce((acc, c) => acc + (Number(c.unidades_stock) || 0), 0)
  );
  totalEnvios = computed(() =>
    this.enviosEstado().reduce((acc, e) => acc + (Number(e.cantidad) || 0), 0)
  );

  ngOnInit(): void {
    this.srvReporte.stockCritico().subscribe({
      next: (res) => this.stockCritico.set(Array.isArray(res) ? res : (res.data ?? [])),
      error: () => {}
    });
    this.srvReporte.inventarioCategoria().subscribe({
      next: (res) => this.categoriasResumen.set(Array.isArray(res) ? res : (res.data ?? [])),
      error: () => {}
    });
    this.srvReporte.enviosEstado().subscribe({
      next: (res) => this.enviosEstado.set(Array.isArray(res) ? res : (res.data ?? [])),
      error: () => {}
    });
    this.srvReporte.rendimientoEnvios().subscribe({
      next: (res) => {
        const data = 'data' in res ? (res.data ?? null) : res;
        this.rendimiento.set(Array.isArray(data) ? (data[0] ?? null) : data);
      },
      error: () => {}
    });
  }
}
