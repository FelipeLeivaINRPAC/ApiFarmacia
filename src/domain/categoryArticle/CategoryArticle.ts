export class CategoryArticle {
    public readonly id: number;
    public name: string;
    public warehouseId: number;
    public isActive: boolean;

    constructor(
        id: number,
        name: string,
        warehouseId: number,
        isActive?: boolean
    ) {
        this.id = id;
        this.name = name;
        this.warehouseId = warehouseId;
        this.isActive = isActive ?? true;
    }
}