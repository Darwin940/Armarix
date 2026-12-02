export interface CategoriaModel {
  id: number;
  nombre: string;
  descripcion?: string | null;
}

export interface CategoriaInput {
  nombre: string;
  descripcion?: string | null;
}
