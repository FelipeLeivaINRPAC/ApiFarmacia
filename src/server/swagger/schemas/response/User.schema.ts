/**
 * @swagger
 * components:
 *   schemas:
 *     response:
 *       UserResponse:
 *         type: object
 *         properties:
 *           id:
 *             type: string
 *             description: ID of the user
 *           rut:
 *             type: number
 *             description: Rut of the user
 *           dv:
 *             type: string
 *             description: Dv of the user
 *           name:
 *             type: string
 *             description: Name of the user
 *           firstLastname:
 *             type: string
 *             description: Firstlastname of the user
 *           secondLastname:
 *             type: string
 *             description: Secondlastname of the user
 *           email:
 *             type: string
 *             format: email
 *             description: Email of the user
 *           birthdate:
 *             type: string
 *             format: date
 *           role:
 *             type: string
 *             description: Role associated to the service
 *           accountId:
 *             type: string
 *             description: ID associated to the user
 *           createdAt:
 *             type: string
 *             format: date-time
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}