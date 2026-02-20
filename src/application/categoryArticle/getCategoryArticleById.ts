import type { CategoryArticle } from "../../domain/categoryArticle/CategoryArticle.js";
import type { CategoryArticleRepository } from "../../domain/categoryArticle/CategoryArticleRepository.js";

export class GetCategoryArticleById {
  constructor(
    private readonly categoryArticleRepository: CategoryArticleRepository
) {}

  async execute(categoryArticleId: number): Promise<CategoryArticle | null> {
    return await this.categoryArticleRepository.getById(categoryArticleId);
  }
}