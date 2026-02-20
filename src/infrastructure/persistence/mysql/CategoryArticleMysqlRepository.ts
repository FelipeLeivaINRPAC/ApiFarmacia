import type { Pool } from "mysql2/promise";
import type { CategoryArticleRepository } from "../../../domain/categoryArticle/CategoryArticleRepository.js";
import type { CategoryArticle } from "../../../domain/categoryArticle/CategoryArticle.js";
import type { CategoryArticleRow } from "./entities/categoryArticle/CategoryArticleRow.js";
import { CategoryArticleMapper } from "./mappers/CategoryArticleMapper.js";

export class CategoryArticleMysqlRepository implements CategoryArticleRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<CategoryArticle[]> {
    const [rows] = await this.pool.query<CategoryArticleRow[]>(
      ` SELECT
          codigo_tipo_articulo,
          codigo_estado,
          nombre_tipo_articulo,
          codigo_bodega
        FROM
          TIPO_ARTICULO;
      `
    );

    return rows.map(row => CategoryArticleMapper.toDomain(row));
  }

  async getById(id: number): Promise<CategoryArticle | null> {
    const [rows] = await this.pool.query<CategoryArticleRow[]>(
      ` SELECT
          codigo_tipo_articulo,
          codigo_estado,
          nombre_tipo_articulo,
          codigo_bodega
        FROM
          TIPO_ARTICULO
        WHERE
          codigo_tipo_articulo = ?
      `,
      [id]
    );

    if (!rows.length) return null;

    return CategoryArticleMapper.toDomain(rows[0]);
  }
}