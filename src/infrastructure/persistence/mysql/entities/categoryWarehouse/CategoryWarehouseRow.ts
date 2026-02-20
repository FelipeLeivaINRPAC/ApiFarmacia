import type { RowDataPacket } from "mysql2";

export interface CategoryWarehouseRow extends RowDataPacket {
  codigo_tipo_bodega: number;
  nombre_tipo_bodega: string;
  codigo_estado: number;
}