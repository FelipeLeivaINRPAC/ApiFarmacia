
export class Article {
    public readonly id: string;
    public readonly minsalCode: string;
    public unitMeasureId: number;
    public quantity: number | null;
    public categoryArticleId: number;
    public codeCreationArticle: number;
    public codePosology: number | null;
    public name: string;
    public warehouseId: number;
    public minStockAbas: number;
    public criticalStockAbas: number | null;
    public minStockFarm: number;
    public criticalStockFarm: number | null;
    public isControlled: boolean;
    public codeArsenal: number;
    public sanitaryRegistry: number;
    public expireDate: Date | null;
    public isSterile: boolean;

    constructor(
        id: string,
        minsalCode: string,
        unitMeasureId: number,
        categoryArticleId: number,
        codeCreationArticle: number,
        name: string,
        warehouseId: number,
        codeArsenal: number,
        isControlled: boolean,
        quantity: number | null,
        codePosology: number | null,
        minStockAbas: number | null,
        minStockFarm: number | null,
        criticalStockAbas: number | null,
        criticalStockFarm: number | null,
        expireDate: Date | null,
        sanitaryRegistry: number | null,
        isSterile: boolean | null,
    ) {
        /**
         * VALIDATIONS
         */
        this.id = id;
        this.minsalCode = minsalCode;
        this.unitMeasureId = unitMeasureId;
        this.categoryArticleId = categoryArticleId;
        this.codeCreationArticle = codeCreationArticle;
        this.name = name;
        this.warehouseId = warehouseId;
        this.codeArsenal = codeArsenal;
        this.isControlled = isControlled ?? false;
        this.minStockAbas = minStockAbas ?? 1;
        this.minStockFarm = minStockFarm ?? 1;
        this.quantity = quantity;
        this.criticalStockAbas = criticalStockAbas;
        this.criticalStockFarm = criticalStockFarm;
        this.expireDate = expireDate;
        this.sanitaryRegistry = sanitaryRegistry ?? 0;
        this.isSterile = isSterile ?? false;
        this.codePosology = codePosology;
    }
}