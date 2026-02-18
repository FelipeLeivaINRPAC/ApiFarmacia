/**
 * @swagger
 * components:
 *   schemas:
 *     response:
 *       AccountResponse:
 *         type: object
 *         properties:
 *           id:
 *             type: string
 *             description: ID of the account
 *           accountTypeId:
 *             type: string
 *             description: ID of the type account
 *           code:
 *             type: string
 *             description: Code of the account
 *           type:
 *             oneOf:
 *               - $ref: '#/components/schemas/response/UserResponse'
 *               - $ref: '#/components/schemas/response/ServiceResponse'
 *           role:
 *             type: string
 *             description: Role of the account
 *           permissions:
 *             type: array
 *             description: Permissions assigned to the role
 *             example: [{service: 'authentication', code: 'users.read'}]
 *           isActive:
 *             type: boolean
 *           isDeleted:
 *             type: boolean
 *           createdAt:
 *             type: string
 *             format: date-time
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 *           deletedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}