import type { Record } from "../entities/record.js";

export interface IRecordRepository {
    getAllByRut(rutPatient: number, nhg?: number): Promise<Record[]>;
}