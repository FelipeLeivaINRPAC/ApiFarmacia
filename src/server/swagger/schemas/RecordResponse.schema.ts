/**
 * @swagger
 * components:
 *   schemas:
 *     RecordResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Unique identifier for record
 *         idReservation:
 *           type: string
 *           description: Unique identifier for the reservation
 *         dateAttention:
 *           type: string
 *           format: date-time
 *           description: Date and time of the attention
 *         professional:
 *           type: string
 *           description: Name of the professional
 *         specialty:
 *           type: string
 *           description: Medical specialty
 *         condition:
 *           type: string
 *           description: Condition of the reservation
 *         diagnosis:
 *           type: string
 *           description: Diagnosis information
 *         assistanceType:
 *           type: string
 *           description: Type of assistance
 *         objectId:
 *           type: string
 *           description: Unique identifier for the object
 *         objectType:
 *           type: string
 *           description: Type of the object
 */
export {}