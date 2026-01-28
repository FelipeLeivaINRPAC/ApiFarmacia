import type { Request, Response } from 'express';
import { messages } from '../../../config/validationMessages.js';
import { RecordResponseDto } from '../../../server/dto/record/Response.dto.js'
import { HttpError } from '../../utils/httpError.js';
import type { IRecordRepository } from '../../../domain/repositories/IRecord.js';
import GetAllRecordsByRut from '../../../application/record/getAllByRut.js';

export class RecordController {
    constructor (private repository: IRecordRepository) {}

    async getAllByRut(req: Request, res: Response) {
        try {
            const { rutPatient } = req.body;
            
            if (!rutPatient || rutPatient <= 0) {
                throw new HttpError(messages.response.errors.server.insuficient_params, 400);    
            }

            const useCase = new GetAllRecordsByRut(this.repository);
            const data = await useCase.execute(Number(rutPatient));

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(item => new RecordResponseDto(item))
            });

        } catch (error: any) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
}   