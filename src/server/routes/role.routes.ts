import { Router } from "express";
import { RoleController } from "../../infrastructure/http/controllers/RoleController.js";
import { validateSchema } from "../middlewares/validator.schema.middleware.js";
import { CreateRoleSchema } from "../../application/roles/schemas/create.schema.js";
import { UpdateRoleSchema } from "../../application/roles/schemas/update.schema.js";
import { AuthorizeMiddleware } from "../middlewares/authorize.middleware.js";
import type { IDatabase } from "../interfaces/database.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import type { Logger } from "../../domain/logger/Logger.js";

export async function buildRoleRoutes(
    database: IDatabase,
    permissionRespository: IPermissionRepository,
    logger: Logger
) {
    const router = Router();

    const { RoleRepository } = await import(`../../infrastructure/db/${database.engine}/roleRepository.js`);

    const repository = new RoleRepository(database.instance, logger);
    const controller = new RoleController(repository, permissionRespository, logger);

    /**
     * @swagger
     * tags:
     *   name: Roles
     *   description: Roles management
     */

    /**
     * @swagger
     * /roles:
     *   get:
     *     tags: [Roles]
     *     summary: Get all roles
     *     description: Retrieve all active roles with their associated permissions.
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of roles
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/response/RoleResponse'
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/', AuthorizeMiddleware(['authentication.roles.read']), controller.getAll.bind(controller));

    /**
     * @swagger
     * /roles/{id}:
     *   get:
     *     tags: [Roles]
     *     summary: Get role by ID
     *     description: Retrieve a role and its permissions using an ID.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Role ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Role found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/RoleResponse'
     *       404:
     *         description: Role not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/:id', AuthorizeMiddleware(['authentication.roles.read']), controller.getById.bind(controller));

    /**
     * @swagger
     * /roles:
     *   post:
     *     tags: [Roles]
     *     summary: Create a role
     *     description: Create a new role and optionally assign permissions.
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/create/RoleCreate'
     *     responses:
     *       201:
     *         description: Role created successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/RoleResponse'
     *       400:
     *         description: Validation error
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.post('/', AuthorizeMiddleware(['authentication.roles.create']), validateSchema(CreateRoleSchema), controller.create.bind(controller));

    /**
     * @swagger
     * /roles/{id}:
     *   put:
     *     tags: [Roles]
     *     summary: Update a role
     *     description: Update role information and its permissions.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Role ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/update/RoleUpdate'
     *     responses:
     *       200:
     *         description: Role updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/RoleResponse'
     *       400:
     *         description: Validation error
     *       404:
     *         description: Role not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.put('/:id', AuthorizeMiddleware(['authentication.roles.update']), validateSchema(UpdateRoleSchema), controller.update.bind(controller));

    /**
     * @swagger
     * /roles/{id}:
     *   delete:
     *     tags: [Roles]
     *     summary: Delete a role
     *     description: Soft delete a role (marks it as inactive and deleted).
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Role ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Role deleted successfully
     *       404:
     *         description: Role not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.delete('/:id', AuthorizeMiddleware(['authentication.roles.delete']), controller.delete.bind(controller));

    return { roleRoutes: router, roleRepository: repository };
}