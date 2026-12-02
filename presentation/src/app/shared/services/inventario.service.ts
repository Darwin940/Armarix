import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { InventarioInput, InventarioModel } from '../models/inventario-model';
import { environment } from '../../../environments/environment';

type Parametros = Record<string, string | number | boolean>;
const _SERVIDOR = environment.servidor;

interface RespuestaLista<T> {
  data?: T[];
}

interface RespuestaItem<T> {
  data: T | null;
}

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly parametros = signal<Parametros | null>(null);
  private readonly itemId = signal<number | null>(null);
  private readonly http = inject(HttpClient);

  readonly inventario = httpResource<RespuestaLista<InventarioModel> | InventarioModel[]>(() => {
    const parametros = this.parametros();
    if (parametros === null) {
      return undefined;
    }
    return {
      url: `${_SERVIDOR}/inventario/filter/0/20`,
      params: parametros
    };
  });

  readonly variantePorId = httpResource<RespuestaItem<InventarioModel> | InventarioModel>(() => {
    const id = this.itemId();
    return id === null ? undefined : `${_SERVIDOR}/inventario/${id}`;
  });

  filtrar(parametros: Parametros): void {
    this.parametros.set({ ...parametros });
  }

  buscarPorId(id: number): void {
    this.itemId.set(id);
  }

  buscarPorCodigoBarras(codigo: string) {
    return this.http.get<RespuestaItem<InventarioModel> | InventarioModel>(
      `${_SERVIDOR}/inventario/barcode/${encodeURIComponent(codigo.trim())}`
    );
  }

  buscarPorPrenda(prendaId: number) {
    return this.http.get<RespuestaLista<InventarioModel> | InventarioModel[]>(
      `${_SERVIDOR}/inventario/prenda/${prendaId}`
    );
  }

  guardar(datos: Partial<InventarioInput>, id?: number) {
    if (id !== undefined) {
      return this.http.put<unknown>(`${_SERVIDOR}/inventario/${id}`, datos);
    }
    return this.http.post<unknown>(`${_SERVIDOR}/inventario`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<unknown>(`${_SERVIDOR}/inventario/${id}`);
  }

  obtenerPorId(id: number) {
    return this.http.get<RespuestaItem<InventarioModel> | InventarioModel>(`${_SERVIDOR}/inventario/${id}`);
  }
}
