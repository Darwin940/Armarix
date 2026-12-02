import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { EnvioInput, EnvioModel } from '../models/envio-model';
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
export class EnvioService {
  private readonly parametros = signal<Parametros | null>(null);
  private readonly itemId = signal<number | null>(null);
  private readonly http = inject(HttpClient);

  readonly envios = httpResource<RespuestaLista<EnvioModel> | EnvioModel[]>(() => {
    const parametros = this.parametros();
    if (parametros === null) {
      return undefined;
    }
    return {
      url: `${_SERVIDOR}/envios/filter/0/20`,
      params: parametros
    };
  });

  readonly envioPorId = httpResource<RespuestaItem<EnvioModel> | EnvioModel>(() => {
    const id = this.itemId();
    return id === null ? undefined : `${_SERVIDOR}/envios/${id}`;
  });

  filtrar(parametros: Parametros): void {
    this.parametros.set({ ...parametros });
  }

  buscarPorId(id: number): void {
    this.itemId.set(id);
  }

  rastrearPorGuia(guia: string) {
    return this.http.get<RespuestaItem<EnvioModel> | EnvioModel>(
      `${_SERVIDOR}/envios/tracking/${encodeURIComponent(guia.trim())}`
    );
  }

  guardar(datos: Partial<EnvioInput>, id?: number) {
    if (id !== undefined) {
      return this.http.put<unknown>(`${_SERVIDOR}/envios/${id}`, datos);
    }
    return this.http.post<unknown>(`${_SERVIDOR}/envios`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<unknown>(`${_SERVIDOR}/envios/${id}`);
  }

  obtenerPorId(id: number) {
    return this.http.get<RespuestaItem<EnvioModel> | EnvioModel>(`${_SERVIDOR}/envios/${id}`);
  }
}
