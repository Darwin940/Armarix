export interface InventarioModel {
  id: number;
  prenda_id: number;
  prenda_nombre?: string;
  sku: string;
  codigo_barras: string;
  talla: string;
  color: string;
  stock_actual: number;
  stock_minimo: number;
  ubicacion?: string | null;
}

export interface InventarioInput {
  prenda_id: number;
  sku: string;
  codigo_barras: string;
  talla: string;
  color: string;
  stock_actual: number;
  stock_minimo: number;
  ubicacion?: string | null;
}
