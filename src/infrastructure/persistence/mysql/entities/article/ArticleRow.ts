import type { RowDataPacket } from "mysql2";

export interface ArticleRow extends RowDataPacket {
  codigo_articulo: string;
  codigo_minsal: string;
  codigo_unidad_medida: number;
  cantidad_unidad_medida: number | null;
  codigo_tipo_articulo: number;
  codigo_creacion_articulo: number;
  codigo_tipo_posologia: number | null;
  nombre_articulo: string;
  codigo_bodega: number;
  stock_minimo_abastec: number | null;
  stock_critico_abastec: number | null;
  stock_minimo_farmacia: number | null;
  stock_critico_farmacia: number | null;
  controlado: number;
  arsenal: number;
  fecha_vencimiento: Date | null;
  registro_sanitario: number;
  es_esteril: number;
}