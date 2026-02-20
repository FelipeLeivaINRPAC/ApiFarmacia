import { Router } from "express";
import type { UnitMeasureController } from "../controllers/UnitMeasureController.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";

export const unitMeasureRoutes = (controller: UnitMeasureController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: UnitMeasures
   *     description: UnitMeasure management
   */

  /**
   * @openapi
   * /unitMeasures:
   *   get:
   *     tags:
   *       - UnitMeasures
   *     summary: Get all unitMeasures
   *     description: Returns a list of all unitMeasures.
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of unitMeasures
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/unitMeasure/unitMeasureResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.unit_measures.read']), controller.getAll.bind(controller));

  /**
   * @openapi
   * /unitMeasures/{id}:
   *   get:
   *     tags:
   *       - UnitMeasures
   *     summary: Get unitMeasure by ID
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
   *              $ref: '#/components/unitMeasure/unitMeasureResponse'
   *       404:
   *         description: UnitMeasure not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.unit_measures.read']), controller.getById.bind(controller));

  return router;
};