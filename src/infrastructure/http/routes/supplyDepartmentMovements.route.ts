import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";
import { Router } from "express";
import type { SupplyDepartmentMovementController } from "../controllers/SupplyDepartmentMovementController.js";

export const supplyDepartmentMovementRoutes = (controller: SupplyDepartmentMovementController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: SupplyDepartmentMovements
   *     description: Supply department movement management
   */

  /**
   * @openapi
   * /supplyDepartmentMovements:
   *   get:
   *     tags:
   *       - SupplyDepartmentMovements
   *     summary: Get all movements in the supply department
   *     description: Returns a list of all movements of the supply department.
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List with the movements of the supply department
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/movement/movementResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.supply_department_movements.read']), controller.getAll.bind(controller));

  /**
   * @openapi
   * /supplyDepartmentMovements/{id}:
   *   get:
   *     tags:
   *       - SupplyDepartmentMovements
   *     summary: Get movement by ID
   *     description: Returns a single movement by its ID
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - name: id
   *         in: path
   *         required: true
   *         description: Movement ID
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Movement found
   *         content:
   *           application/json:
   *             schema:
   *              $ref: '#/components/movement/movementResponse'
   *       404:
   *         description: Movement not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.supply_department_movements.read']), controller.getById.bind(controller));

  return router;
};