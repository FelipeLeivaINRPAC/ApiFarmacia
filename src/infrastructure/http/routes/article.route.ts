import { Router } from "express";
import type { ArticleController } from "../controllers/ArticleController.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";

export const articleRoutes = (controller: ArticleController) => {
  const router = Router();

  /**
   * @openapi
   * tags:
   *   - name: Articles
   *     description: Articles management
   */

  /**
   * @openapi
   * /articles:
   *   get:
   *     tags:
   *       - Articles
   *     summary: Get all articles
   *     description: Returns a list of all articles
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of articles
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/article/articleResponse'
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/", AuthorizeMiddleware(['farmacia.articles.read']), controller.getAll.bind(controller));

  /**
   * @openapi
   * /articles/{id}:
   *   get:
   *     tags:
   *       - Articles
   *     summary: Get a article by ID
   *     description: Returns a single article by its ID
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - name: id
   *         in: path
   *         required: true
   *         description: Article ID
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Article found
   *         content:
   *           application/json:
   *             schema:
   *              $ref: '#/components/article/articleResponse'
   *       404:
   *         description: Article not found
   *       401:
   *         description: Unauthorized
   *       403:
   *         description: Forbidden (missing permission)
   */
  router.get("/:id", AuthorizeMiddleware(['farmacia.articles.read']), controller.getById.bind(controller));

  return router;
};
