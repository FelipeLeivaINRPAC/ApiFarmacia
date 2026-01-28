import { type Request, type Response } from 'express';
import type { IReservationRepository } from "../../../domain/repositories/IReservationRepository.js";
import { messages } from '../../../config/validationMessages.js';
import { HttpError } from '../../utils/httpError.js';
import getParam from '../../utils/getParam.js';
import AES from '../../security/AES.js';
import GetReservationById from '../../../application/reservation/getById.js';
import { ReservationResponseDto } from '../../../server/dto/reservation/Response.dto.js';

export class ReservationController {
    constructor (private repository: IReservationRepository) {}

    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.idReservation, '-1');
            const id = Number(AES.decrypt(idEncrypted));

            const useCaseGetData = new GetReservationById(this.repository);
            const reservationData = await useCaseGetData.execute(Number(id));

            const urlPDF = `http://10.5.150.60/site/diary/agenda_new/ficha_clinica/impresion_ficha.php?` +
                        `codigo_reserva=${reservationData.idReservation}` +
                        `&numero_ficha_impresion=${reservationData.typePrint}`;

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new ReservationResponseDto(reservationData, urlPDF)
            });

        } catch (error: any) {
            if (error instanceof HttpError) {
                return res.status(error.statusCode).json({
                    success: false,
                    message: error.message
                });
            }

            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
}   