export interface StockCriticoItem {
  prenda_id: number;
  codigo_estilo: string;
  prenda: string;
  categoria: string;
  variante_id: number;
  sku: string;
  talla: string;
  color: string;
  stock_actual: number;
  stock_minimo: number;
  faltante: number;
}

export interface RendimientoEnvios {
  total_entregados: number;
  a_tiempo: number;
  demorados: number;
  porcentaje_a_tiempo: number;
  horas_promedio_entrega: number;
  horas_promedio_retraso: number;
}

export interface InventarioCategoriaItem {
  categoria_id: number;
  categoria: string;
  total_prendas: number;
  total_variantes: number;
  unidades_stock: number;
  valor_costo: number;
  valor_venta: number;
}

export interface EnvioEstadoItem {
  estado: string;
  cantidad: number;
  porcentaje: number;
}
