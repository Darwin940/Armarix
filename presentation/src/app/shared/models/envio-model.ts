export const ESTADOS_ENVIO = [
  'En_Preparacion',
  'Recolectado',
  'En_Ruta',
  'Entregado',
  'Devuelto'
] as const;

export type EstadoEnvio = (typeof ESTADOS_ENVIO)[number];

export interface EnvioModel {
  id: number;
  guia_rastreo: string;
  destinatario: string;
  telefono?: string | null;
  direccion_destino: string;
  estado: EstadoEnvio;
  fecha_estimada_entrega?: string | null;
  fecha_entrega?: string | null;
  created_at?: string;
}

export interface EnvioInput {
  guia_rastreo: string;
  destinatario: string;
  telefono?: string | null;
  direccion_destino: string;
  estado: EstadoEnvio;
  fecha_estimada_entrega?: string | null;
  fecha_entrega?: string | null;
}
