import type { Request, Response } from "express";
import type { GetArticles } from "../../../application/article/getArticles.js";
import type { GetArticleById } from "../../../application/article/getArticleById.js";
import { ArticleResponseDTO } from "../response/articleResponseDTO.js";
import { messages } from "../../../config/messages.js";

export class ArticleController {
  constructor(
    private readonly getArticles: GetArticles,
    private readonly getArticleById: GetArticleById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getArticles.execute();

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new ArticleResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const result = await this.getArticleById.execute(id);

      if (result === null) {
        res.status(404).json({
          success: false,
          message: messages.validation.article.not_found,
          data: null
        });
        return;
      }

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: new ArticleResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}