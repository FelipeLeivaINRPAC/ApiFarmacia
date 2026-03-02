import { Config } from "../../config/Config.js";
import { initDatabase } from "../../application/database/initDatabase.js";
import type { ArticleRepository } from "../../domain/article/ArticleRepository.js";
import type { CategoryArticleRepository } from "../../domain/categoryArticle/CategoryArticleRepository.js";
import type { CategoryWarehouseRepository } from "../../domain/categoryWarehouse/CategoryWarehouseRepository.js";
import type { SupplyDepartmentMovementRepository } from "../../domain/supplyDepartmentMovements/SupplyDepartmentMovementRepository.js";
import type { UnitMeasureRepository } from "../../domain/unitMeasure/UnitMeasureRepository.js";
import type { WarehouseRepository } from "../../domain/warehouse/WarehouseRepository.js";

type RepositoryFactory = {
  articleRepository: ArticleRepository;
  categoryArticleRepository: CategoryArticleRepository;
  categoryWarehouseRepository: CategoryWarehouseRepository;
  supplyDepartmentMovementRepository: SupplyDepartmentMovementRepository
  unitMeasureRepository: UnitMeasureRepository;
  warehouseRepository: WarehouseRepository;
};

export async function buildRepositories(): Promise<RepositoryFactory> {
  switch (Config.database.engine) {
    case "mysql": {
      const database = await initDatabase("mysql");

      const { ArticleMysqlRepository } = await import(
        "./mysql/ArticleMysqlRepository.js"
      );
      const { CategoryArticleMysqlRepository } = await import(
        "./mysql/CategoryArticleMysqlRepository.js"
      );
      const { CategoryWarehouseMysqlRepository } = await import(
        "./mysql/CategoryWarehouseMysqlRepository.js"
      );
      const { SupplyDepartmentMovementsMysqlRepository } = await import(
        "./mysql/SupplyDeparmentMovementMysqlRepository.js"
      );
      const { UnitMeasureMysqlRepository } = await import(
        "./mysql/UnitMeasureMysqlRepository.js"
      );
      const { WarehouseMysqlRepository } = await import(
        "./mysql/WarehouseMysqlRepository.js"
      );
      
      return {
        articleRepository: new ArticleMysqlRepository(database),
        categoryArticleRepository: new CategoryArticleMysqlRepository(database),
        categoryWarehouseRepository: new CategoryWarehouseMysqlRepository(database),
        supplyDepartmentMovementRepository: new SupplyDepartmentMovementsMysqlRepository(database),
        unitMeasureRepository: new UnitMeasureMysqlRepository(database),
        warehouseRepository: new WarehouseMysqlRepository(database),
      };
    }

    default:
      throw new Error(`Unknown database engine: ${Config.database.engine}`);
  }
}