/**
 * @swagger
 * components:
 *   schemas:
 *     create:
 *       PermissionCreate:
 *         type: object
 *         required:
 *           - code
 *           - description
 *           - service
 *         properties:
 *           code:
 *             type: string
 *             description: Code the permission
 *             example: users.read
 *           description:
 *             type: string
 *             description: Information about the permission
 *             example: This permission allow to read users information
 *           isActive:
 *             type: boolean
 *             example: true
 *             default: true
 *             description: Whether the permission is active
 *           service:
 *             type: string
 *             example: users
 *             description: Service associated to the permission
 *           createdAt:
 *             type: string
 *             format: date-time
 *             default: today
 */
export {}