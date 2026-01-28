
import type { Record } from "../../../domain/entities/record.js";
import AES from "../../../infrastructure/security/AES.js";

export class RecordResponseDto {
    id: string;
    idReservation: string;
    dateAttention: Date;
    professional: string;
    specialty: string;
    condition: string;
    diagnosis: string;
    assistanceType: string;
    objectId: string;
    objectType: string;

    constructor(data: Record) {
        this.id = AES.encrypt(data.id);
        this.idReservation = AES.encrypt(data.idReservation);
        this.dateAttention = data.dateAttention;
        this.professional = data.professional;
        this.specialty = data.specialty;
        this.condition = data.condition;
        this.diagnosis = data.diagnosis;
        this.assistanceType = data.assistanceType;
        this.objectId = AES.encrypt(data.objectId);
        this.objectType = data.objectType;
    }
}