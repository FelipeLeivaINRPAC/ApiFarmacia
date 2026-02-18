/**
 * @swagger
 * components:
 *   schemas:
 *     response:
 *       PermissionResponse:
 *         type: object
 *         properties:
 *           id:
 *             type: string
 *             example: abc123
 *           code:
 *             type: string
 *             description: Code of ther permission
 *           description:
 *             type: string
 *             description: Description of the permission
 *           isActive:
 *             type: boolean
 *             description: Indicate if the permission is enable or disabled
 *           service:
 *             type: string
 *             description: Name of the service associated to this permission
 *           createdAt:
 *             type: string
 *             format: date-time
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}