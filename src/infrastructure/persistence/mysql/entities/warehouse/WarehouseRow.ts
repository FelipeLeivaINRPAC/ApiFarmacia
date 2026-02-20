import type { RowDataPacket } from "mysql2";

export interface WarehouseRow extends RowDataPacket {
  codigo_bodega: number;
  codigo_servicio_clinico: number;
  codigo_tipo_bodega: number;
  nombre_bodega: string;
  codigo_bodega_int: string | null;
  codigo_estado: number;
  crea_articulo: number;
}