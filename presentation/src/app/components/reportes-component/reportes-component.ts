import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ReporteService } from '../../shared/services/reporte.service';
import { PrintService } from '../../shared/services/print.service';
import {
  EnvioEstadoItem,
  InventarioCategoriaItem,
  RendimientoEnvios,
  StockCriticoItem
} from '../../shared/models/reporte-model';

@Component({
  selector: 'app-reportes-component',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './reportes-component.html'
})
export class ReportesComponent implements OnInit {
  private readonly srvReporte = inject(ReporteService);
  private readonly srvPrint = inject(PrintService);

  stockCritico = signal<StockCriticoItem[]>([]);
  rendimiento = signal<RendimientoEnvios | null>(null);
  inventarioCategoria = signal<InventarioCategoriaItem[]>([]);
  enviosEstado = signal<EnvioEstadoItem[]>([]);
  cargando = signal(false);

  maxUnidadesCategoria = computed(() => {
    const valores = this.inventarioCategoria().map((c) => Number(c.unidades_stock) || 0);
    return Math.max(1, ...valores);
  });

  displayedColumnsStock: string[] = [
    'codigo_estilo',
    'prenda',
    'categoria',
    'sku',
    'talla',
    'color',
    'stock_actual',
    'stock_minimo',
    'faltante'
  ];

  displayedColumnsCategoria: string[] = [
    'categoria',
    'total_prendas',
    'total_variantes',
    'unidades_stock',
    'valor_costo',
    'valor_venta'
  ];

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);

    this.srvReporte.stockCritico().subscribe({
      next: (res) => {
        this.stockCritico.set(Array.isArray(res) ? res : (res.data ?? []));
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });

    this.srvReporte.rendimientoEnvios().subscribe({
      next: (res) => {
        const data = 'data' in res ? (res.data ?? null) : res;
        this.rendimiento.set(Array.isArray(data) ? (data[0] ?? null) : data);
      },
      error: () => this.rendimiento.set(null)
    });

    this.srvReporte.inventarioCategoria().subscribe({
      next: (res) => {
        this.inventarioCategoria.set(Array.isArray(res) ? res : (res.data ?? []));
      },
      error: () => this.inventarioCategoria.set([])
    });

    this.srvReporte.enviosEstado().subscribe({
      next: (res) => {
        this.enviosEstado.set(Array.isArray(res) ? res : (res.data ?? []));
      },
      error: () => this.enviosEstado.set([])
    });
  }

  anchoBarraCategoria(unidades: number): number {
    return Math.round(((Number(unidades) || 0) / this.maxUnidadesCategoria()) * 100);
  }

  imprimirStockCritico(): void {
    const cols = ['Estilo', 'Prenda', 'Categoría', 'SKU', 'Talla', 'Color', 'Stock', 'Mínimo', 'Faltante'];
    const rows = this.stockCritico().map((i) => [
      i.codigo_estilo,
      i.prenda,
      i.categoria,
      i.sku,
      i.talla,
      i.color,
      String(i.stock_actual),
      String(i.stock_minimo),
      String(i.faltante)
    ]);
    this.srvPrint.print(cols, rows, 'Reporte de Stock Crítico');
  }

  imprimirRendimiento(): void {
    const r = this.rendimiento();
    if (!r) return;
    const cols = ['Indicador', 'Valor'];
    const rows = [
      ['Total entregados', String(r.total_entregados ?? 0)],
      ['Entregados a tiempo', String(r.a_tiempo ?? 0)],
      ['Entregados demorados', String(r.demorados ?? 0)],
      ['Porcentaje a tiempo', `${r.porcentaje_a_tiempo ?? 0}%`],
      ['Horas promedio de entrega', String(r.horas_promedio_entrega ?? 0)],
      ['Horas promedio de retraso', String(r.horas_promedio_retraso ?? 0)]
    ];
    this.srvPrint.print(cols, rows, 'Reporte de Rendimiento de Envíos');
  }

  imprimirInventarioCategoria(): void {
    const cols = ['Categoría', 'Prendas', 'Variantes', 'Unidades', 'Valor Costo', 'Valor Venta'];
    const rows = this.inventarioCategoria().map((c) => [
      c.categoria,
      String(c.total_prendas),
      String(c.total_variantes),
      String(c.unidades_stock),
      String(c.valor_costo),
      String(c.valor_venta)
    ]);
    this.srvPrint.print(cols, rows, 'Reporte de Inventario por Categoría');
  }

  imprimirEnviosEstado(): void {
    const cols = ['Estado', 'Cantidad', 'Porcentaje'];
    const rows = this.enviosEstado().map((e) => [
      e.estado.replace('_', ' '),
      String(e.cantidad),
      `${e.porcentaje}%`
    ]);
    this.srvPrint.print(cols, rows, 'Reporte de Envíos por Estado');
  }
}
