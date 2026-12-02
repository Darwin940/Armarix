import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { UsuarioInput, UsuarioModel } from '../models/usuario-model';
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
export class UsuarioService {
  private readonly parametros = signal<Parametros | null>(null);
  private readonly itemId = signal<number | null>(null);
  private readonly http = inject(HttpClient);

  readonly usuarios = httpResource<RespuestaLista<UsuarioModel> | UsuarioModel[]>(() => {
    const parametros = this.parametros();
    if (parametros === null) {
      return undefined;
    }
    return {
      url: `${_SERVIDOR}/usuarios/filter/0/20`,
      params: parametros
    };
  });

  readonly usuarioPorId = httpResource<RespuestaItem<UsuarioModel> | UsuarioModel>(() => {
    const id = this.itemId();
    return id === null ? undefined : `${_SERVIDOR}/usuarios/${id}`;
  });

  filtrar(parametros: Parametros): void {
    this.parametros.set({ ...parametros });
  }

  buscarPorId(id: number): void {
    this.itemId.set(id);
  }

  guardar(datos: Partial<UsuarioInput>, id?: number) {
    if (id !== undefined) {
      return this.http.put<unknown>(`${_SERVIDOR}/usuarios/${id}`, datos);
    }
    return this.http.post<unknown>(`${_SERVIDOR}/usuarios`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<unknown>(`${_SERVIDOR}/usuarios/${id}`);
  }

  obtenerPorId(id: number) {
    return this.http.get<RespuestaItem<UsuarioModel> | UsuarioModel>(`${_SERVIDOR}/usuarios/${id}`);
  }
}
