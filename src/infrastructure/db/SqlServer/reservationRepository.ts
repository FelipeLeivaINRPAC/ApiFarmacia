import mysql, { type RowDataPacket } from 'mysql2/promise';
import { actionLogger, Logger } from "../../../domain/services/logger.js";
import { Reservation } from "../../../domain/entities/reservation.js";
import type { IReservationRepository } from "../../../domain/repositories/IReservationRepository.js";
import type { IReservationRow } from "../interfaces/index.js";

interface ReservationRow extends IReservationRow, RowDataPacket {}

export class ReservationRepository implements IReservationRepository {
    constructor(private pool: mysql.Pool) {}

    async getReservationById(id: number): Promise<Reservation|null> {
        try {
            const [rows] = await this.pool.query<ReservationRow[]>(`
                SELECT
                    r.codigo_reserva_atencion AS id_reservation,
                    r.rut_pnatural AS rut_patient,
                    CONCAT(r.nombres, ' ', r.apellido_paterno, ' ', r.apellido_materno) AS fullname_patient,
                    r.fecha_nacimiento AS birthdate_patient,
                    r.telefono1 AS phone_patient,
                    r.numero_hermano_gemelo AS nhg_patient,
                    r.evento AS event_patient,
                    pre.nombre_prevision AS prevition_patient,
                    r.rut_profesional AS rut_professional,
                    CONCAT(p.nombre_pnatural, ' ', p.apellido_paterno, ' ', p.apellido_materno) AS fullname_professional,
                    e.nombre_especialidad AS specialty_professional,
                    DATE_FORMAT(r.fecha_registro,'%d/%m/%Y') AS date_reservation,
                    CASE WHEN e.codigo_tipo_impresion_ficha = 2 THEN 8 ELSE e.codigo_tipo_impresion_ficha END AS type_print,
                --  fm.numero_ficha_medica AS date_creation
                    r.rut_pnatural AS serial_document,
                    'title' AS title_document
                FROM
                    RESERVA_ATENCION AS r
                    INNER JOIN ESPECIALIDAD_MEDICA_V2 AS e ON r.codigo_especialidad = e.codigo_especialidad
                    LEFT JOIN PNATURAL AS p ON r.rut_profesional = p.rut_pnatural
                    LEFT JOIN PREVISION AS pre ON r.codigo_prevision = pre.codigo_prevision
                    --   LEFT JOIN FICHA_MEDICA AS fm ON r.rut_pnatural = fm.rut_pnatural
                WHERE
                    r.codigo_especialidad = e.codigo_especialidad
                    AND r.codigo_reserva_atencion = ?;
            `, [id]);

            if (rows.length !== 1) return null;

            const row = rows[0];

            return new Reservation({
                idReservation: row!.id_reservation,
                rutPatient: row!.rut_patient,
                fullnamePatient: row!.fullname_patient,
                birthdate: row!.birthdate_patient,
                phonePatient: row!.phone_patient,
                nhgPatient: row!.nhg_patient,
                eventPatient: row!.event_patient,
                previtionPatient: row!.prevition_patient,
                rutProfessional: row!.rut_professional,
                fullnameProfessional: row!.fullname_professional,
                specialtyProfessional: row!.specialty_name,
                dateReservation: row!.date_reservation,
                typePrint: row!.type_print,
                serialDocument: row!.serial_document,
                titleDocument: row!.title_document,
            });

        } catch (error: any) {
            await Logger.create({
                action: actionLogger.error,
                message: error.message
            });
            throw error;
        }
    }
}