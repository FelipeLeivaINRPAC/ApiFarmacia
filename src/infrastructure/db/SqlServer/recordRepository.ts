import { Record } from "../../../domain/entities/record.js";
import mysql, { type RowDataPacket } from 'mysql2/promise';
import { actionLogger, Logger } from "../../../domain/services/logger.js";
import type { IRecordRow } from "../interfaces/index.js"; 
import type { IRecordRepository } from "../../../domain/repositories/IRecord.js";

interface RecordRow extends IRecordRow, RowDataPacket {}

export class RecordRepository implements IRecordRepository {
    constructor(private pool: mysql.Pool) {}

    async getAllByRut(rutPatient: number, nhg: number = 0): Promise<Record[]> {
        try {
            const [result] = await this.pool.query<RecordRow[][]>(`CALL GetHistoricalRecordsByUser(?, ?)`, [rutPatient, nhg]);
            const rows = result[0];
            
            if (!rows || rows.length === 0) return [];

            return rows.map(row =>
                new Record({
                    id: row.id,
                    idReservation: row.code_reservation,
                    dateAttention: row.date_attention,
                    professional: row.professional,
                    specialty: row.specialty,
                    condition: row.current_condition,
                    diagnosis: row.diagnosis,
                    assistanceType: row.assistance_type,
                    objectId: row.object_id,
                    objectType: row.object_type
                })
            );

        } catch (error: any) {
            await Logger.create({
                action: actionLogger.error,
                message: error.message
            });
            throw error;
        }
    }
}