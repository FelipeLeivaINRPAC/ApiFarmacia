import { Reservation } from "../entities/reservation.js";

export interface IReservationRepository {
    getReservationById(id: number): Promise<Reservation|null>;
}