import { Router } from "express";
import type { WarehouseController } from "../controllers/WarehouseController.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";

export const warehouseRoutes = (controller: WarehouseController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: Warehouses
   *     description: Warehouse management
   */

  /**
   * @openapi
   * /warehouses:
   *   get:
   *     tags:
   *       - Warehouses
   *     summary: Get all warehouses
   *     description: Returns a list of all warehouses.
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of warehouses
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/warehouse/warehouseResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.warehouses.read']), controller.getAll.bind(controller));

  /**
   * @openapi
   * /warehouses/{id}:
   *   get:
   *     tags:
   *       - Warehouses
   *     summary: Get warehouse by ID
   *     description: Returns a single categoryWarehouse by its ID
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - name: id
   *         in: path
   *         required: true
   *         description: Warehouse ID
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Warehouse found
   *         content:
   *           application/json:
   *             schema:
   *              $ref: '#/components/warehouse/warehouseResponse'
   *       404:
   *         description: Warehouse not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.warehouses.read']), controller.getById.bind(controller));

  return router;
};