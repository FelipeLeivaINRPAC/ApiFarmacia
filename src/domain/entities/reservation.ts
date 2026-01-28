import { calculateAge, calculateRutDV, formatRut } from "../../infrastructure/utils/general.js";

export interface IReservation {
    idReservation: number;
    rutPatient: number;
    dvPatient?: string;
    fullnamePatient: string;
    birthdate: string;
    agePatient?: number;
    phonePatient?: number;
    nhgPatient: number;
    eventPatient: number;
    previtionPatient: string;
    rutProfessional: number;
    dvProfessional?: string;
    fullnameProfessional: string;
    specialtyProfessional: string;
    dateReservation: string;
    typePrint: number;
    serialDocument: number;
    titleDocument: string;
}

export class Reservation {
    readonly idReservation: number;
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
    rutFormatedProfessional: string;
    dvProfessional: string;
    fullnameProfessional: string;
    specialtyProfessional: string;
    dateReservation: string;
    typePrint: number;
    serialDocument: number;
    titleDocument: string;
    createdAt: Date;

    constructor(data: IReservation) {
        this.idReservation = data.idReservation;
        this.rutPatient = data.rutPatient;
        this.dvPatient = calculateRutDV(data.rutPatient);
        this.rutFormatedPatient = formatRut(this.rutPatient, this.dvPatient);
        this.fullnamePatient = data.fullnamePatient;
        this.birthdate = data.birthdate;
        this.agePatient = calculateAge(data.birthdate);
        this.phonePatient = data.phonePatient ?? 0;
        this.nhgPatient = data.nhgPatient;
        this.eventPatient = data.eventPatient;
        this.previtionPatient = data.previtionPatient;
        this.rutProfessional = data.rutProfessional;
        this.dvProfessional = calculateRutDV(data.rutProfessional);
        this.rutFormatedProfessional = formatRut(this.rutProfessional, this.dvProfessional);
        this.fullnameProfessional = data.fullnameProfessional;
        this.specialtyProfessional = data.specialtyProfessional;
        this.dateReservation = data.dateReservation;
        this.typePrint = data.typePrint;
        this.serialDocument = data.serialDocument;
        this.titleDocument = data.titleDocument;
        this.createdAt = new Date();
    }
}