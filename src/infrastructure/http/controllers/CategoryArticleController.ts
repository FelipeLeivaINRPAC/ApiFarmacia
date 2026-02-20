import type { Request, Response } from "express";
import type { GetCategoryArticles } from "../../../application/categoryArticle/getCategoryArticles.js";
import type { GetCategoryArticleById } from "../../../application/categoryArticle/getCategoryArticleById.js";
import { messages } from "../../../config/messages.js";
import { CategoryArticleResponseDTO } from "../response/categoryArticleResponseDTO.js";

export class CategoryArticleController {
  constructor(
    private readonly getCategoryArticles: GetCategoryArticles,
    private readonly getCategoryArticleById: GetCategoryArticleById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getCategoryArticles.execute();
      
      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new CategoryArticleResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const result = await this.getCategoryArticleById.execute(Number(req.params.id));

      if (result === null) {
        res.status(404).json({
          success: false,
          message: messages.validation.categoryArticle.not_found,
          data: null
        });
        return;
      }

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: new CategoryArticleResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}