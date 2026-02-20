import type { Article } from "../../domain/article/Article.js";
import type { ArticleRepository } from "../../domain/article/ArticleRepository.js";

export class GetArticleById {
  constructor(
    private readonly articleRepository: ArticleRepository
) {}

  async execute(articleId: string): Promise<Article | null> {
    return await this.articleRepository.getById(articleId);
  }
}