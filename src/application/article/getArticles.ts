import type { Article } from "../../domain/article/Article.js";
import type { ArticleRepository } from "../../domain/article/ArticleRepository.js";

export class GetArticles {
  constructor(
    private readonly articleRepository: ArticleRepository
) {}

  async execute(): Promise<Article[]> {
    return await this.articleRepository.getAll();
  }
}