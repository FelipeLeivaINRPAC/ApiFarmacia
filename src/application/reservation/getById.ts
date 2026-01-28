import { messages } from "../../config/validationMessages.js";
import type { Reservation } from "../../domain/entities/reservation.js";
import type { IReservationRepository } from "../../domain/repositories/IReservationRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export default class GetReservationById {
    constructor(private repository: IReservationRepository) {}

    async execute(id: number): Promise<Reservation> {
        const reservation = await this.repository.getReservationById(id);

        if (!reservation) {
            throw new HttpError(messages.response.errors.reservations.not_found, 404);
        }

        return reservation;
    }
}