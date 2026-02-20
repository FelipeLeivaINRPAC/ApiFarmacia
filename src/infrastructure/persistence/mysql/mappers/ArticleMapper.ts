import type { ArticleRow } from "../entities/article/ArticleRow.js";
import { Article } from "../../../../domain/article/Article.js";
import type { ArticlePersistence } from "../entities/article/ArticlePersistence.js";

export class ArticleMapper {
  static toDomain(row: ArticleRow): Article {
    return new Article(
      row.codigo_articulo,
      row.codigo_minsal,
      row.codigo_unidad_medida,
      row.codigo_tipo_articulo,
      row.codigo_creacion_articulo,
      row.nombre_articulo,
      row.codigo_bodega,
      row.arsenal,
      row.controlado === 1,
      row.cantidad_unidad_medida,
      row.codigo_tipo_posologia,
      row.stock_minimo_abastec,
      row.stock_minimo_farmacia,
      row.stock_critico_abastec,
      row.stock_critico_farmacia,
      row.fecha_vencimiento,
      row.registro_sanitario,
      row.es_esteril === 1
    );
  }

  static toPersistence(article: Article): ArticlePersistence {
    return {
      codigo_articulo: article.id,
      codigo_minsal: article.minsalCode,
      codigo_unidad_medida: article.unitMeasureId,
      cantidad_unidad_medida: article.quantity,
      codigo_tipo_articulo: article.categoryArticleId,
      codigo_creacion_articulo: article.codeCreationArticle,
      codigo_tipo_posologia: article.codePosology,
      nombre_articulo: article.name,
      codigo_bodega: article.warehouseId,
      stock_minimo_abastec: article.minStockAbas,
      stock_critico_abastec: article.criticalStockAbas,
      stock_minimo_farmacia: article.minStockFarm,
      stock_critico_farmacia: article.criticalStockFarm,
      controlado: article.isControlled ? 1 : 0,
      arsenal: article.codeArsenal,
      fecha_vencimiento: article.expireDate,
      registro_sanitario: article.sanitaryRegistry,
      es_esteril: article.isSterile ? 1 : 0
    };
  }
}