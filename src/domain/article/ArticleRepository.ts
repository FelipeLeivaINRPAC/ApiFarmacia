import type { Article } from "./Article.js";

export interface ArticleRepository {
    getAll(): Promise<Article[]>;
    getById(id: string): Promise<Article | null>;
}