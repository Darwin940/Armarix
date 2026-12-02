export const GENEROS = ['Hombre', 'Mujer', 'Unisex', 'Infantil'] as const;
export type GeneroPrenda = (typeof GENEROS)[number];

export interface PrendaModel {
  id: number;
  categoria_id: number;
  categoria_nombre?: string;
  codigo_estilo: string;
  nombre: string;
  descripcion?: string | null;
  marca?: string | null;
  genero: GeneroPrenda;
  precio_costo: number;
  precio_venta: number;
  imagen_url?: string | null;
  activo: number | boolean;
}

export interface PrendaInput {
  categoria_id: number;
  codigo_estilo: string;
  nombre: string;
  descripcion?: string | null;
  marca?: string | null;
  genero: GeneroPrenda;
  precio_costo: number;
  precio_venta: number;
  imagen_url?: string | null;
  activo?: number;
}
