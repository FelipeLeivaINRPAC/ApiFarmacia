import type { RowDataPacket } from "mysql2";

export interface UnitMeasureRow extends RowDataPacket {
  codigo_unidad_medida: number;
  codigo_estado: number;
  nombre_unidad_medida: string;
  nombre_abreviado: string;
}