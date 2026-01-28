export interface IRecord {
    id: number;
    idReservation: number;
    dateAttention: Date;
    professional: string;
    specialty: string;
    condition: string;
    diagnosis: string;
    assistanceType: string;
    objectId: number;
    objectType: string;
}

export class Record {
    readonly id: number;
    readonly idReservation: number;
    dateAttention: Date;
    professional: string;
    specialty: string;
    condition: string;
    diagnosis: string;
    assistanceType: string;
    objectId: number;
    objectType: string;

    constructor(element: IRecord) {
        this.id = element.id ?? Date.now();
        this.idReservation = element.idReservation;
        this.dateAttention = element.dateAttention;
        this.professional = element.professional;
        this.specialty = element.specialty;
        this.condition = element.condition;
        this.diagnosis = element.diagnosis;
        this.assistanceType = element.assistanceType;
        this.objectId = element.objectId;
        this.objectType = element.objectType;
    }
}