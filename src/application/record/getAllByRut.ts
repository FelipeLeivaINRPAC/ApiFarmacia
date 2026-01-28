import type { Record } from "../../domain/entities/record.js";
import type { IRecordRepository } from "../../domain/repositories/IRecord.js";

export default class GetAllRecordsByRut {
    constructor (private repository: IRecordRepository) {}

    async execute(rutPatient: number): Promise<Record[]> {
        return await this.repository.getAllByRut(rutPatient);
    }
}