
import type { Reservation } from "../../../domain/entities/reservation.js";
import AES from "../../../infrastructure/security/AES.js";

export class ReservationResponseDto {
    idReservation: string;
    rutPatient: number;
    dvPatient: string;
    rutFormatedPatient: string;
    fullnamePatient: string;
    birthdate: string;
    agePatient: number;
    phonePatient: number;
    nhgPatient: number;
    eventPatient: number;
    previtionPatient: string;
    rutProfessional: number;
    dvProfessional: string;
    rutFormatedProfessional: string;
    fullnameProfessional: string;
    specialtyProfessional: string;
    dateReservation: string;
    createdAt: Date;
    urlPDF: string;

    constructor(data: Reservation, urlPDF: string) {
        this.idReservation = AES.encrypt(data.idReservation);
        this.rutPatient = data.rutPatient;
        this.dvPatient = data.dvPatient;
        this.rutFormatedPatient = data.rutFormatedPatient;
        this.fullnamePatient = data.fullnamePatient;
        this.birthdate = data.birthdate;
        this.agePatient = data.agePatient;
        this.phonePatient = data.phonePatient;
        this.nhgPatient = data.nhgPatient;
        this.eventPatient = data.eventPatient;
        this.previtionPatient = data.previtionPatient;
        this.rutProfessional = data.rutProfessional;
        this.dvProfessional = data.dvProfessional;
        this.rutFormatedProfessional = data.rutFormatedProfessional;
        this.fullnameProfessional = data.fullnameProfessional;
        this.specialtyProfessional = data.specialtyProfessional;
        this.dateReservation = data.dateReservation;
        this.createdAt = data.createdAt;
        this.urlPDF = urlPDF; 
    }
}