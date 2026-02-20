import type { Article } from "../../../domain/article/Article.js";
import AES from "../../security/AES.js";

export class ArticleResponseDTO {
    id: string;
    minsalCode: string;
    unitMeasureId: string;
    categoryArticleId: string;
    codeCreationArticle: number;
    name: string;
    warehouseId: string;
    codeArsenal: number;
    quantity: number;
    codePosology: number | null;
    minStockAbas: number;
    minStockFarm: number;
    isControlled: boolean;
    criticalStockAbas: number;
    criticalStockFarm: number;
    expireDate: Date | null;
    sanitaryRegistry: number | null;
    isSterile: boolean;

    constructor (article: Article) {
        this.id = AES.encrypt(article.id);
        this.minsalCode = article.minsalCode;
        this.unitMeasureId = AES.encrypt(article.unitMeasureId);
        this.categoryArticleId = AES.encrypt(article.categoryArticleId);
        this.codeCreationArticle = article.codeCreationArticle;
        this.name = article.name;
        this.warehouseId = AES.encrypt(article.warehouseId);
        this.codeArsenal = article.codeArsenal;
        this.quantity = article.quantity ?? 0;
        this.codePosology = article.codePosology;
        this.minStockAbas = article.minStockAbas ?? 0;
        this.minStockFarm = article.minStockFarm ?? 0;
        this.isControlled = article.isControlled;
        this.criticalStockAbas = article.criticalStockAbas ?? 0;
        this.criticalStockFarm = article.criticalStockFarm ?? 0;
        this.expireDate = article.expireDate;
        this.sanitaryRegistry = article.sanitaryRegistry;
        this.isSterile = article.isSterile;
    }
}