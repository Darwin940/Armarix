import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  EnvioEstadoItem,
  InventarioCategoriaItem,
  RendimientoEnvios,
  StockCriticoItem
} from '../models/reporte-model';
import { environment } from '../../../environments/environment';

const _SERVIDOR = environment.servidor;

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private readonly http = inject(HttpClient);

  stockCritico() {
    return this.http.get<{ data?: StockCriticoItem[] } | StockCriticoItem[]>(
      `${_SERVIDOR}/reportes/stock-critico`
    );
  }

  rendimientoEnvios() {
    return this.http.get<{ data?: RendimientoEnvios } | RendimientoEnvios>(
      `${_SERVIDOR}/reportes/rendimiento-envios`
    );
  }

  inventarioCategoria() {
    return this.http.get<{ data?: InventarioCategoriaItem[] } | InventarioCategoriaItem[]>(
      `${_SERVIDOR}/reportes/inventario-categoria`
    );
  }

  enviosEstado() {
    return this.http.get<{ data?: EnvioEstadoItem[] } | EnvioEstadoItem[]>(
      `${_SERVIDOR}/reportes/envios-estado`
    );
  }
}
