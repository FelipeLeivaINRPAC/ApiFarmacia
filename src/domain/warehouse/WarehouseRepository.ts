import type { Warehouse } from "./Warehouse.js";

export interface WarehouseRepository {
    getAll(): Promise<Warehouse[]>;
    getById(id: number): Promise<Warehouse | null>;
}