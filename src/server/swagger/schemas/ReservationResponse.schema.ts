/**
 * @swagger
 * components:
 *   schemas:
 *     ReservationResponse:
 *       type: object
 *       properties:
 *         idReservation:
 *           type: string
 *           description: Unique identifier for the reservation
 * 
 *         rutPatient:
 *           type: number
 *           description: Rut of the patient
 * 
 *         fullnamePatient:
 *           type: string
 *           description: Full name of the patient
 * 
 *         rutProfessional:
 *           type: number
 *           description: Rut of the professional
 * 
 *         fullnameProfessional:
 *           type: string
 *           description: Full name of the professional
 * 
 *         nhg:
 *           type: number
 *           description: Número Hermano Gemelo number
 * 
 *         eventNumber:
 *           type: number
 *           description: Event number
 * 
 *         dateReservation:
 *           type: string
 *           format: date-time
 *           description: Date and time of the reservation
 * 
 *         typePrint:
 *           type: number
 *           description: Type of print
 * 
 *         serialDocument:
 *           type: number
 *           description: Serial document number
 * 
 *         titleDocument:
 *           type: string
 *           description: Title of the document
 *         urlPDF:
 *           type: string
 *           description: URL to download the PDF associated
 */
export {}