import type { CategoryWarehouse } from "../../../domain/categoryWarehouse/CategoryWarehouse.js";
import AES from "../../security/AES.js";

export class CategoryWarehouseResponseDTO {
    id: string;
    name: string;
    isActive: boolean;

    constructor (categoryWarehouse: CategoryWarehouse) {
        this.id = AES.encrypt(categoryWarehouse.id);
        this.name = categoryWarehouse.name;
        this.isActive = categoryWarehouse.isActive;
    }
}