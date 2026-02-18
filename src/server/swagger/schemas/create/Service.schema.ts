/**
 * @swagger
 * components:
 *   schemas:
 *     create:
 *       CreateService:
 *         type: object
 *         required:
 *           - name
 *           - roleId
 *         properties:
 *           name:
 *             type: string
 *             example: Name of the service
 *           roleId:
 *             type: string
 *             example: ID of the role associated
 *           createdAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}