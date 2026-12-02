import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { PrendaInput, PrendaModel } from '../models/prenda-model';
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
export class PrendaService {
  private readonly parametros = signal<Parametros | null>(null);
  private readonly itemId = signal<number | null>(null);
  private readonly http = inject(HttpClient);

  readonly prendas = httpResource<RespuestaLista<PrendaModel> | PrendaModel[]>(() => {
    const parametros = this.parametros();
    if (parametros === null) {
      return undefined;
    }
    return {
      url: `${_SERVIDOR}/prendas/filter/0/20`,
      params: parametros
    };
  });

  readonly prendaPorId = httpResource<RespuestaItem<PrendaModel> | PrendaModel>(() => {
    const id = this.itemId();
    return id === null ? undefined : `${_SERVIDOR}/prendas/${id}`;
  });

  filtrar(parametros: Parametros): void {
    this.parametros.set({ ...parametros });
  }

  buscarPorId(id: number): void {
    this.itemId.set(id);
  }

  guardar(datos: Partial<PrendaInput>, id?: number) {
    if (id !== undefined) {
      return this.http.put<unknown>(`${_SERVIDOR}/prendas/${id}`, datos);
    }
    return this.http.post<unknown>(`${_SERVIDOR}/prendas`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<unknown>(`${_SERVIDOR}/prendas/${id}`);
  }

  obtenerPorId(id: number) {
    return this.http.get<RespuestaItem<PrendaModel> | PrendaModel>(`${_SERVIDOR}/prendas/${id}`);
  }
}
