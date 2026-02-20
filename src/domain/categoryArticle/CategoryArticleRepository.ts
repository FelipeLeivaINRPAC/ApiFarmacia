import type { CategoryArticle } from "./CategoryArticle.js";

export interface CategoryArticleRepository {
    getAll(): Promise<CategoryArticle[]>;
    getById(id: number): Promise<CategoryArticle | null>;
}