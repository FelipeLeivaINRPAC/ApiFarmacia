/**
 * @swagger
 * components:
 *   schemas:
 *     response:
 *       ServiceResponse:
 *         type: object
 *         properties:
 *           id:
 *             type: string
 *             description: ID of the service
 *           name:
 *             type: string
 *             description: Name of the service
 *           apiKeyHash:
 *             type: string
 *             description: API KEY
 *           expireAt:
 *             type: string
 *             format: date-time
 *           accountId:
 *             type: string
 *             description: ID of the account
 *           role:
 *             type: string
 *             description: Role associated to the service
 *           createdAt:
 *             type: string
 *             format: date-time
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}