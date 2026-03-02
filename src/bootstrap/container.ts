import { PinoLogger } from "../infrastructure/logger/PinoLogger.js";

// Factory
import { buildRepositories } from "../infrastructure/persistence/index.js";

// Use cases
import { GetArticles } from "../application/article/getArticles.js";
import { GetArticleById } from "../application/article/getArticleById.js";

import { GetCategoryArticles } from "../application/categoryArticle/getCategoryArticles.js";
import { GetCategoryArticleById } from "../application/categoryArticle/getCategoryArticleById.js";

import { GetCategoryWarehouses } from "../application/categoryWarehouse/getCategoryWarehouses.js";
import { GetCategoryWarehouseById } from "../application/categoryWarehouse/getCategoryWarehouseById.js";

import { GetMovements } from "../application/supplyDeparmentMovements/getSupplyDepartmentMovement.js";
import { GetMovementsById } from "../application/supplyDeparmentMovements/getSupplyDepartmentMovementById.js";

import { GetUnitMeasures } from "../application/unitMeasure/getUnitMeasures.js";
import { GetUnitMeasureById } from "../application/unitMeasure/getUnitMeasureById.js";

import { GetWarehouses } from "../application/warehouse/getWarehouses.js";
import { GetWarehouseById } from "../application/warehouse/getWarehouseById.js";


// Controllers
import { ArticleController } from "../infrastructure/http/controllers/ArticleController.js";
import { CategoryArticleController } from "../infrastructure/http/controllers/CategoryArticleController.js";
import { CategoryWarehouseController } from "../infrastructure/http/controllers/CategoryWarehouseController.js";
import { UnitMeasureController } from "../infrastructure/http/controllers/UnitMeasureController.js";
import { WarehouseController } from "../infrastructure/http/controllers/WarehouseController.js";
import { SupplyDepartmentMovementController } from "../infrastructure/http/controllers/SupplyDepartmentMovementController.js";

export async function buildContainer() {
  const logger = new PinoLogger();

  // Adapters
  const {
    articleRepository,
    categoryArticleRepository,
    categoryWarehouseRepository,
    supplyDepartmentMovementRepository,
    unitMeasureRepository,
    warehouseRepository,
  } = await buildRepositories();


  // Use cases - Article
  const getArticles = new GetArticles(articleRepository);
  const getArticleById = new GetArticleById(articleRepository);

  // Use cases - CategoryArticle
  const getCategoryArticles = new GetCategoryArticles(categoryArticleRepository);
  const getCategoryArticleById = new GetCategoryArticleById(categoryArticleRepository);

  // Use cases - CategoryWarehouse
  const getMovements = new GetMovements(supplyDepartmentMovementRepository);
  const getMovementsById = new GetMovementsById(supplyDepartmentMovementRepository);

    // Use cases - CategoryWarehouse
  const getCategoryWarehouses = new GetCategoryWarehouses(categoryWarehouseRepository);
  const getCategoryWarehouseById = new GetCategoryWarehouseById(categoryWarehouseRepository);

  // Use cases - UnitMeasure
  const getUnitMeasures = new GetUnitMeasures(unitMeasureRepository);
  const getUnitMeasureById = new GetUnitMeasureById(unitMeasureRepository);

  // Use cases - Warehouse
  const getWarehouses = new GetWarehouses(warehouseRepository);
  const getWarehouseById = new GetWarehouseById(warehouseRepository);


  // Controllers
  const articleController = new ArticleController(getArticles, getArticleById);
  const categoryArticleController = new CategoryArticleController(getCategoryArticles, getCategoryArticleById);
  const categoryWarehouseController = new CategoryWarehouseController(getCategoryWarehouses, getCategoryWarehouseById);
  const supplyDepartmentMovementController = new SupplyDepartmentMovementController(getMovements, getMovementsById);
  const unitMeasureController = new UnitMeasureController(getUnitMeasures, getUnitMeasureById);
  const warehouseController = new WarehouseController(getWarehouses, getWarehouseById);

  return {
    articleController,
    categoryArticleController,
    categoryWarehouseController,
    supplyDepartmentMovementController,
    unitMeasureController,
    warehouseController,
    logger
  };
}