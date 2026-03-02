import { articleRoutes } from "../infrastructure/http/routes/article.route.js";
import { AuthMiddleware } from "../infrastructure/http/middlewares/auth.middleware.js";
import { buildContainer } from "./container.js";
import { categoryArticleRoutes } from "../infrastructure/http/routes/categoryArticle.route.js";
import { categoryWarehouseRoutes } from "../infrastructure/http/routes/categoryWarehouse.route.js";
import { HttpError } from "../infrastructure/utils/httpError.js";
import { messages } from "../config/messages.js";
import { metricsRoutes } from "../infrastructure/http/routes/metrics.routes.js";
import { RenderCommonPage } from "../infrastructure/utils/renderCommonPage.js";
import { responseTimeMiddleware } from "../infrastructure/http/middlewares/metrics.middleware.js";
import { swaggerSpec } from "../config/swagger.js";
import { unitMeasureRoutes } from "../infrastructure/http/routes/unitMeasure.route.js";
import { warehouseRoutes } from "../infrastructure/http/routes/warehouse.route.js";
import express, { type Request, type Response, type NextFunction } from "express";
import swaggerUi from "swagger-ui-express";
import { supplyDepartmentMovementRoutes } from "../infrastructure/http/routes/supplyDepartmentMovements.route.js";


export async function CreateApp(environment: string, urlDocumentation: string) {
  const app = express();

  const {
    articleController,
    categoryArticleController,
    categoryWarehouseController,
    supplyDepartmentMovementController,
    unitMeasureController,
    warehouseController
  } = await buildContainer();

  app.use(express.json());
  app.use(responseTimeMiddleware);
  app.use(metricsRoutes);

  app.get('/', (_req, res) => {
    res.status(200).send(
      RenderCommonPage({
        title: messages.response.welcome.title + ' - ' + environment,
        description: messages.response.welcome.description,
        url_documentation: urlDocumentation
      })
    );
  });

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use(AuthMiddleware);
  app.use("/articles", articleRoutes(articleController));
  app.use("/categoryArticles", categoryArticleRoutes(categoryArticleController));
  app.use("/categoryWarehouses", categoryWarehouseRoutes(categoryWarehouseController));
  app.use("/supplyDepartmentMovements", supplyDepartmentMovementRoutes(supplyDepartmentMovementController));
  app.use("/unitMeasures", unitMeasureRoutes(unitMeasureController));
  app.use("/warehouses", warehouseRoutes(warehouseController));
  
  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      message: messages.response.errors.server.route_not_found
    });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);

    if (err instanceof HttpError) {
      return res.status(err.statusCode).json({
        message: err.message
      });
    }

    res.status(500).json({
      message:
        err instanceof Error
          ? err.message
          : messages.response.errors.server.unknown
    });
  });

  return app;
}