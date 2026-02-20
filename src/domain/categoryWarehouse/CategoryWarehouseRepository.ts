import type { CategoryWarehouse } from "./CategoryWarehouse.js";

export interface CategoryWarehouseRepository {
    getAll(): Promise<CategoryWarehouse[]>;
    getById(id: number): Promise<CategoryWarehouse | null>;
}