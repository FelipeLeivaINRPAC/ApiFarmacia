export interface IRecordRow {
    id: number;
    code_reservation: number;
    date_attention: Date;
    professional: string;
    specialty: string;
    current_condition: string;
    diagnosis: string;
    assistance_type: string;
    object_id: number;
    object_type: string;
}