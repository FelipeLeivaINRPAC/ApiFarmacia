import type { SupplyDepartmentMovement } from "./SupplyDepartmentMovement.js";

export interface SupplyDepartmentMovementRepository {
    getAll(): Promise<SupplyDepartmentMovement[]>;
    getById(id: number): Promise<SupplyDepartmentMovement | null>;
}