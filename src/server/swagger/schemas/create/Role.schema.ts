/**
 * @swagger
 * components:
 *   schemas:
 *     create:
 *       RoleCreate:
 *         type: object
 *         required:
 *           - name
 *         properties:
 *           name:
 *             type: string
 *             example: "ADMIN"
 *             description: Role name
 *           description:
 *             type: string
 *             example: The role ADMIN can do everything
 *           permissions:
 *             type: array
 *             description: Permissions assigned to the role
 *             example: ['abc1231','abc1232','abc1232']
 *           isActive:
 *             type: boolean
 *             example: true
 *             description: Whether the role is active
 *             default: true
 */
export {}