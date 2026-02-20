import type { Warehouse } from "../../../domain/warehouse/Warehouse.js";
import AES from "../../security/AES.js";

export class WarehouseResponseDTO {
    id: string;
    serviceCode: number;
    categoryWarehouseId: string;
    name: string;
    internalCode: string | null;
    isActive: boolean;
    allowCreateArticle: boolean;

    constructor (warehouse: Warehouse) {
        this.id = AES.encrypt(warehouse.id);
        this.serviceCode = warehouse.serviceCode;
        this.categoryWarehouseId = AES.encrypt(warehouse.categoryWarehouseId);
        this.name = warehouse.name;
        this.internalCode = warehouse.internalCode;
        this.isActive = warehouse.isActive;
        this.allowCreateArticle = warehouse.allowCreateArticle;
    }
}