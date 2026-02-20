import type { CategoryArticle } from "../../../domain/categoryArticle/CategoryArticle.js";
import AES from "../../security/AES.js";

export class CategoryArticleResponseDTO {
    id: string;
    name: string;
    warehouseId: string;
    isActive: boolean;

    constructor (categoryArticle: CategoryArticle) {
        this.id = AES.encrypt(categoryArticle.id);
        this.name = categoryArticle.name;
        this.warehouseId = AES.encrypt(categoryArticle.warehouseId);
        this.isActive = categoryArticle.isActive;
    }
}