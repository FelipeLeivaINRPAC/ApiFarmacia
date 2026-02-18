import { CreateServiceSchema } from '../../application/services/schemas/create.schema.js';
import { AuthorizeMiddleware } from '../middlewares/authorize.middleware.js';
import { ServiceController } from '../../infrastructure/http/controllers/ServiceController.js';
import { UpdateServiceSchema } from '../../application/services/schemas/update.schema.js';
import { validateSchema } from '../middlewares/validator.schema.middleware.js';
import Router from 'express';
import type { IDatabase } from '../interfaces/database.js';
import type { IRoleRepository } from '../../domain/repositories/IRoleRepository.js';
import type { Logger } from '../../domain/logger/Logger.js';

export async function buildServiceRoutes(
    database: IDatabase,
    roleRepository: IRoleRepository,
    logger: Logger
) {
    const router = Router();

    const { ServiceRepository } = await import(`../../infrastructure/db/${database.engine}/serviceRepository.js`);

    const repository = new ServiceRepository(database.instance, logger);
    const controller = new ServiceController(repository, roleRepository, logger);

    /**
     * @swagger
     * tags:
     *   name: Services
     *   description: Services management
     */

    /**
     * @swagger
     * /services:
     *   get:
     *     tags: [Services]
     *     summary: Get all services
     *     description: Retrieve all services active.
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of services
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/response/ServiceResponse'
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/', AuthorizeMiddleware(['authentication.services.read']), controller.getAll.bind(controller));

    /**
     * @swagger
     * /services/{id}:
     *   get:
     *     tags: [Services]
     *     summary: Get a service by ID
     *     description: Retrieve a service using its ID.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Service ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Service found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/ServiceResponse'
     *       404:
     *         description: Service not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.get('/:id', AuthorizeMiddleware(['authentication.services.read']), controller.getById.bind(controller));

    /**
     * @swagger
     * /services:
     *   post:
     *     tags: [Services]
     *     summary: Create a service
     *     description: Create a new service
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/create/CreateService'
     *     responses:
     *       201:
     *         description: Service created successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/ServiceResponse'
     *       400:
     *         description: Validation error
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.post('/', AuthorizeMiddleware(['authentication.services.create']), validateSchema(CreateServiceSchema), controller.create.bind(controller));

    /**
     * @swagger
     * /services/{id}:
     *   put:
     *     tags: [Services]
     *     summary: Update a service
     *     description: Update an existing service using its ID.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Service ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/update/ServiceUpdate'
     *     responses:
     *       200:
     *         description: Service updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/ServiceResponse'
     *       400:
     *         description: Validation error
     *       404:
     *         description: Service not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden
     */
    router.put('/:id', AuthorizeMiddleware(['authentication.services.update']), validateSchema(UpdateServiceSchema), controller.update.bind(controller));
    
    return { serviceRoutes: router, serviceRepository: repository };
}