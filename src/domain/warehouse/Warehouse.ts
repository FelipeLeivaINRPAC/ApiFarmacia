export class Warehouse {
  public readonly id: number;
  public serviceCode: number;
  public categoryWarehouseId: number;
  public name: string;
  public internalCode: string | null;
  public isActive: boolean;
  public allowCreateArticle: boolean;

  constructor(
    id: number,
    serviceCode: number,
    categoryWarehouseId: number,
    name: string,
    internalCode: string | null,
    isActive?: boolean | null,
    allowCreateArticle?: boolean | null
  ) {
    this.id = id;
    this.serviceCode = serviceCode;
    this.categoryWarehouseId = categoryWarehouseId;
    this.name = name;
    this.internalCode = internalCode;
    this.isActive = isActive ?? true;
    this.allowCreateArticle = allowCreateArticle ?? false;
  }
}