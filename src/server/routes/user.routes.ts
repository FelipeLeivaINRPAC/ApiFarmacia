import { CreateUserSchema } from '../../application/users/schemas/createUser.schema.js';
import { Router } from 'express';
import { UpdateUserSchema } from '../../application/users/schemas/updateUser.schema.js';
import { UserController } from '../../infrastructure/http/controllers/UserController.js';
import { validateSchema } from '../middlewares/validator.schema.middleware.js';
import { AuthorizeMiddleware } from '../middlewares/authorize.middleware.js';
import type { IDatabase } from '../interfaces/database.js';
import type { IRoleRepository } from '../../domain/repositories/IRoleRepository.js';
import type { Logger } from '../../domain/logger/Logger.js';

export async function buildUserRoutes(
    database: IDatabase,
    roleRepository: IRoleRepository,
    logger: Logger
) {
    const router = Router();

    const { UserRepository } = await import(`../../infrastructure/db/${database.engine}/userRepository.js`);

    const repository = new UserRepository(database.instance, logger);
    const controller = new UserController(repository, roleRepository, logger);

    /**
     * @openapi
     * tags:
     *   - name: Users
     *     description: User management
     */

    /**
     * @openapi
     * /users:
     *   get:
     *     tags:
     *       - Users
     *     summary: Get all users
     *     description: Returns a list of all active users with his roles.
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of users
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/response/UserResponse'
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.get('/', AuthorizeMiddleware(['authentication.users.read']), controller.getAll.bind(controller));

    /**
     * @openapi
     * /users/{id}:
     *   get:
     *     tags:
     *       - Users
     *     summary: Get user by ID
     *     description: Returns a single user by its identifier.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: User ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: User found
     *         content:
     *           application/json:
     *             schema:
     *              $ref: '#/components/schemas/response/UserResponse'
     *       404:
     *         description: User not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.get('/:id', AuthorizeMiddleware(['authentication.users.read']), controller.getById.bind(controller));

    /**
     * @openapi
     * /users:
     *   post:
     *     tags:
     *       - Users
     *     summary: Create a new user
     *     description: Creates a new user and assigns a role if is sended.
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/create/UserCreate'
     *     responses:
     *       201:
     *         description: User created successfully
     *         content:
     *              application/json:
     *                  schema:
     *                      $ref: '#/components/schemas/response/UserResponse'
     *       400:
     *         description: Validation error
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.post('/', AuthorizeMiddleware(['authentication.users.create']), validateSchema(CreateUserSchema), controller.create.bind(controller));

    /**
     * @openapi
     * /users/{id}:
     *   put:
     *     tags:
     *       - Users
     *     summary: Update user
     *     description: Updates user information and role.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: User ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/update/UserUpdate'
     *     responses:
     *       200:
     *         description: User updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/UserResponse'
     *       400:
     *         description: Validation error
     *       404:
     *         description: User not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.put('/:id', AuthorizeMiddleware(['authentication.users.update']), validateSchema(UpdateUserSchema), controller.update.bind(controller));

    return { userRoutes: router, userRepository: repository };
}
