export interface UsuarioModel {
  id: number;
  rol_id: number;
  rol_nombre?: string;
  nombre: string;
  apellidos: string;
  email: string;
  activo: number | boolean;
  created_at?: string;
}

export interface UsuarioInput {
  rol_id: number;
  nombre: string;
  apellidos: string;
  email: string;
  password?: string;
  activo?: number;
}
