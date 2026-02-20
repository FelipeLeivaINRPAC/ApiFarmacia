import { Router } from "express";
import type { CategoryArticleController } from "../controllers/CategoryArticleController.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";

export const categoryArticleRoutes = (controller: CategoryArticleController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: CategoryArticles
   *     description: Category article management
   */

  /**
   * @openapi
   * /categoryArticles:
   *   get:
   *     tags:
   *       - CategoryArticles
   *     summary: Get all category of articles
   *     description: Returns a list of all category of articles.
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of article's categories
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/categoryArticle/categoryArticleResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.category_articles.read']), controller.getAll.bind(controller));

  /**
   * @openapi
   * /categoryArticles/{id}:
   *   get:
   *     tags:
   *       - CategoryArticles
   *     summary: Get category article by ID
   *     description: Returns a single category article by its ID
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - name: id
   *         in: path
   *         required: true
   *         description: Category article ID
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Category article found
   *         content:
   *           application/json:
   *             schema:
   *              $ref: '#/components/categoryArticle/categoryArticleResponse'
   *       404:
   *         description: CategoryArticle not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.category_articles.read']), controller.getById.bind(controller));

  return router;
};