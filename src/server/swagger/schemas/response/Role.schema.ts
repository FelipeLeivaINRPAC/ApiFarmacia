/**
 * @swagger
 * components:
 *   schemas:
 *     response:
 *       RoleResponse:
 *         type: object
 *         properties:
 *           id:
 *             type: string
 *             description: ID of the role
 *           name:
 *             type: string
 *             description: Name the role
 *             example: ADMIN
 *           description:
 *             type: string
 *             description: Description of the role
 *             example: This role can do everything
 *           isActive:
 *             type: boolean
 *             description: Indicate if the role is enable or disabled
 *           permissions:
 *             type: array
 *             description: List of permissions associated to the role
 *             items:
 *               $ref: '#/components/schemas/response/PermissionResponse'
 *           createdAt:
 *             type: string
 *             format: date-time
 *           updatedAt:
 *             type: string
 *             format: date-time
 *             nullable: true
 */
export {}