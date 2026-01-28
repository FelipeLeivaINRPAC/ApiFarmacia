export interface IReservationRow {
    id_reservation: number;
    rut_patient: number;
    fullname_patient: string;
    birthdate_patient: string;
    phone_patient: number;
    nhg_patient: number;
    event_patient: number;
    prevition_patient: string;
    rut_professional: number;
    fullname_professional: string;
    specialty_professional: string;
    date_reservation: string;
    type_print: number;
    serial_document: number;
    title_document: string;
    current_date: string;
}