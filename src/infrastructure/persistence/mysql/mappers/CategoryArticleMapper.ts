import type { CategoryArticleRow } from "../entities/categoryArticle/CategoryArticleRow.js";
import { CategoryArticle } from "../../../../domain/categoryArticle/CategoryArticle.js";
import type { CategoryArticlePersistence } from "../entities/categoryArticle/CategoryArticlePersistence.js";

export class CategoryArticleMapper {
  static toDomain(row: CategoryArticleRow): CategoryArticle {
    return new CategoryArticle(
      row.codigo_tipo_articulo,
      row.nombre_tipo_medida,
      row.codigo_bodega,
      row.codigo_estado === 1
    );
  }

  static toPersistence(categoryArticle: CategoryArticle): CategoryArticlePersistence {
    return {
      codigo_tipo_articulo: categoryArticle.id,
      nombre_tipo_medida: categoryArticle.name,
      codigo_bodega: categoryArticle.warehouseId,
      codigo_estado: categoryArticle.isActive ? 1 : 0,
    };
  }
}