import type { RowDataPacket } from "mysql2";

export interface CategoryArticleRow extends RowDataPacket {
  codigo_tipo_articulo: number;
  codigo_estado: number;
  nombre_tipo_medida: string;
  codigo_bodega: number;
}