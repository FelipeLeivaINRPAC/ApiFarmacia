/**
 * @swagger
 * components:
 *   schemas:
 *     update:
 *       UserUpdate:
 *         type: object
 *         properties:
 *           name:
 *             type: string
 *             example: "Juan Carlos"
 *           firstLastname:
 *             type: string
 *             example: "Pérez"
 *           secondLastname:
 *             type: string
 *             example: "González"
 *           email:
 *             type: string
 *             format: email
 *           password:
 *             type: string
 *             format: password
 *             description: New password
 *           birthdate:
 *             type: string
 *             format: date
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}