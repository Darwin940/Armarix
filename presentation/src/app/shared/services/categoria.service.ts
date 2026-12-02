import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { CategoriaInput, CategoriaModel } from '../models/categoria-model';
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
export class CategoriaService {
  private readonly parametros = signal<Parametros | null>(null);
  private readonly itemId = signal<number | null>(null);
  private readonly http = inject(HttpClient);

  readonly categorias = httpResource<RespuestaLista<CategoriaModel> | CategoriaModel[]>(() => {
    const parametros = this.parametros();
    if (parametros === null) {
      return undefined;
    }
    return {
      url: `${_SERVIDOR}/categorias/filter/0/20`,
      params: parametros
    };
  });

  readonly categoriaPorId = httpResource<RespuestaItem<CategoriaModel> | CategoriaModel>(() => {
    const id = this.itemId();
    return id === null ? undefined : `${_SERVIDOR}/categorias/${id}`;
  });

  filtrar(parametros: Parametros): void {
    this.parametros.set({ ...parametros });
  }

  buscarPorId(id: number): void {
    this.itemId.set(id);
  }

  guardar(datos: Partial<CategoriaInput>, id?: number) {
    if (id !== undefined) {
      return this.http.put<unknown>(`${_SERVIDOR}/categorias/${id}`, datos);
    }
    return this.http.post<unknown>(`${_SERVIDOR}/categorias`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<unknown>(`${_SERVIDOR}/categorias/${id}`);
  }

  obtenerPorId(id: number) {
    return this.http.get<RespuestaItem<CategoriaModel> | CategoriaModel>(`${_SERVIDOR}/categorias/${id}`);
  }
}
