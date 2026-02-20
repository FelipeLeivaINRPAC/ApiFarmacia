import { Router } from "express";
import type { CategoryWarehouseController } from "../controllers/CategoryWarehouseController.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";

export const categoryWarehouseRoutes = (controller: CategoryWarehouseController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: CategoryWarehouses
   *     description: CategoryWarehouse management
   */

  /**
   * @openapi
   * /categoryWarehouses:
   *   get:
   *     tags:
   *       - CategoryWarehouses
   *     summary: Get all categoryWarehouses
   *     description: Returns a list of all categoryWarehouses.
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of categoryWarehouses
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/categoryWarehouse/categoryWarehouseResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.category_warehouses.read']), controller.getAll.bind(controller));

   /**
   * @openapi
   * /categoryWarehouses/{id}:
   *   get:
   *     tags:
   *       - CategoryWarehouses
   *     summary: Get categoryWarehouse by ID
   *     description: Returns a single categoryWarehouse by its ID
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - name: id
   *         in: path
   *         required: true
   *         description: UnitMeasure ID
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: UnitMeasure found
   *         content:
   *           application/json:
   *             schema:
   *              $ref: '#/components/categoryWarehouse/categoryWarehouseResponse'
   *       404:
   *         description: UnitMeasure not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.category_warehouses.read']), controller.getById.bind(controller));

  return router;
};