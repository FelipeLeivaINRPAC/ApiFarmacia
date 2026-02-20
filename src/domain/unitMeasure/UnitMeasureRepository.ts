import type { UnitMeasure } from "./UnitMeasure.js";

export interface UnitMeasureRepository {
    getAll(): Promise<UnitMeasure[]>;
    getById(id: number): Promise<UnitMeasure | null>;
}