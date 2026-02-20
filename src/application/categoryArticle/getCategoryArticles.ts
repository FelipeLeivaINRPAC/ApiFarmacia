import type { CategoryArticle } from "../../domain/categoryArticle/CategoryArticle.js";
import type { CategoryArticleRepository } from "../../domain/categoryArticle/CategoryArticleRepository.js";

export class GetCategoryArticles {
  constructor(
    private readonly categoryArticleRepository: CategoryArticleRepository
) {}

  async execute(): Promise<CategoryArticle[]> {
    return await this.categoryArticleRepository.getAll();
  }
}