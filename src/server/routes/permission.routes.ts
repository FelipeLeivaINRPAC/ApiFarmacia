import { Router } from "express";
import { PermissionController } from "../../infrastructure/http/controllers/PermissionController.js";
import { validateSchema } from "../middlewares/validator.schema.middleware.js";
import { CreatePermissionSchema } from "../../application/permissions/schemas/createPermission.schema.js";
import { UpdatePermissionSchema } from "../../application/permissions/schemas/updatePermission.schema.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";
import type { IDatabase } from "../interfaces/database.js";
import type { Logger } from "../../domain/logger/Logger.js";

export async function buildPermissionRoutes(
    database: IDatabase,
    logger: Logger
) {
    const router = Router();

    const { PermissionRepository } = await import(`../../infrastructure/db/${database.engine}/permissionRepository.js`);
    
    const repository = new PermissionRepository(database.instance, logger);
    const controller = new PermissionController(repository, logger);
    
    /**
     * @swagger
     * tags:
     *   name: Permissions
     *   description: Permissions management
     */

    /**
     * @swagger
     * /permissions:
     *   get:
     *     tags: [Permissions]
     *     summary: Get all permissions
     *     description: Retrieve all active permissions that are not deleted.
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of permissions
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/response/PermissionResponse'
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/', AuthorizeMiddleware(['authentication.permissions.read']), controller.getAll.bind(controller));

    /**
     * @swagger
     * /permissions/{id}:
     *   get:
     *     tags: [Permissions]
     *     summary: Get permission by ID
     *     description: Retrieve a permission using its ID.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Permission ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Permission found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/PermissionResponse'
     *       404:
     *         description: Permission not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/:id', AuthorizeMiddleware(['authentication.permissions.read']), controller.getById.bind(controller));

    /**
     * @swagger
     * /permissions:
     *   post:
     *     tags: [Permissions]
     *     summary: Create a permission
     *     description: Create a new permission with action and entity.
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/create/PermissionCreate'
     *     responses:
     *       201:
     *         description: Permission created successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/PermissionResponse'
     *       400:
     *         description: Validation error
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.post('/', AuthorizeMiddleware(['authentication.permissions.create']), validateSchema(CreatePermissionSchema), controller.create.bind(controller));

    /**
     * @swagger
     * /permissions/{id}:
     *   put:
     *     tags: [Permissions]
     *     summary: Update a permission
     *     description: Update an existing permission using its ID.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Permission ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/update/PermissionUpdate'
     *     responses:
     *       200:
     *         description: Permission updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/PermissionResponse'
     *       400:
     *         description: Validation error
     *       404:
     *         description: Permission not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.put('/:id', AuthorizeMiddleware(['authentication.permissions.update']), validateSchema(UpdatePermissionSchema), controller.update.bind(controller));

    /**
     * @swagger
     * /permissions/{id}:
     *   delete:
     *     tags: [Permissions]
     *     summary: Delete a permission
     *     description: Soft deletes a permission (marks it as inactive and deleted).
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Permission ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Permission deleted successfully
     *       404:
     *         description: Permission not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.delete('/:id', AuthorizeMiddleware(['authentication.permissions.delete']), controller.delete.bind(controller));

    return { permissionRoutes: router, permissionRespository: repository };
}