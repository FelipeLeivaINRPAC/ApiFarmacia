import type { Pool } from "mysql2/promise";
import type { ArticleRepository } from "../../../domain/article/ArticleRepository.js";
import type { Article } from "../../../domain/article/Article.js";
import type { ArticleRow } from "./entities/article/ArticleRow.js";
import { ArticleMapper } from "./mappers/ArticleMapper.js";

export class ArticleMysqlRepository implements ArticleRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<Article[]> {
    const [rows] = await this.pool.query<ArticleRow[]>(
      ` SELECT
          codigo_articulo,
          codigo_minsal,
          codigo_unidad_medida,
          cantidad_unidad_medida,
          codigo_tipo_articulo,
          codigo_creacion_articulo,
          codigo_tipo_posologia,
          nombre_articulo,
          codigo_bodega,
          stock_minimo_abastec,
          stock_critico_abastec,
          stock_minimo_farmacia,
          stock_critico_farmacia,
          controlado,
          arsenal,
          fecha_vencimiento,
          registro_sanitario,
          es_esteril
        FROM
          ARTICULO;
      `
    );

    return rows.map(row => ArticleMapper.toDomain(row));
  }

  async getById(id: string): Promise<Article | null> {
    const [rows] = await this.pool.query<ArticleRow[]>(
      ` SELECT
          codigo_articulo,
          codigo_minsal,
          codigo_unidad_medida,
          cantidad_unidad_medida,
          codigo_tipo_articulo,
          codigo_creacion_articulo,
          codigo_tipo_posologia,
          nombre_articulo,
          codigo_bodega,
          stock_minimo_abastec,
          stock_critico_abastec,
          stock_minimo_farmacia,
          stock_critico_farmacia,
          controlado,
          arsenal,
          fecha_vencimiento,
          registro_sanitario,
          es_esteril
        FROM
          ARTICULO
        WHERE
          codigo_articulo = ?
      `,
      [id]
    );

    if (!rows.length) return null;

    return ArticleMapper.toDomain(rows[0]);
  }
}