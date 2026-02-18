import { AccountController } from '../../infrastructure/http/controllers/AccountController.js';
import { AuthorizeMiddleware } from '../middlewares/authorize.middleware.js';
import { Router } from 'express';
import { validateSchema } from '../middlewares/validator.schema.middleware.js';
import type { IDatabase } from '../interfaces/database.js';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IServiceRepository } from '../../domain/repositories/IServiceRepository.js';
import { UpdateAccountSchema } from '../../application/accounts/schemas/update.schema.js';
import { DeleteAccountSchema } from '../../application/accounts/schemas/delete.schema.js';
import type { Logger } from '../../domain/logger/Logger.js';

export async function buildAccountRoutes(
    database: IDatabase,
    userRepository: IUserRepository,
    serviceRepository: IServiceRepository,
    logger: Logger
) {
    const router = Router();

    const { AccountRepository } = await import(`../../infrastructure/db/${database.engine}/accountRepository.js`);

    const repository = new AccountRepository(database.instance, logger);
    const controller = new AccountController(repository, userRepository, serviceRepository, logger);

    /**
     * @openapi
     * tags:
     *   - name: Accounts
     *     description: Account management
     */

    /**
     * @openapi
     * /accounts:
     *   get:
     *     tags:
     *       - Accounts
     *     summary: Get all accounts
     *     description: Returns a list of all active (non-deleted).
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of accounts
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/response/AccountResponse'
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.get('/', AuthorizeMiddleware(['authentication.accounts.read']), controller.getAll.bind(controller));

    /**
     * @openapi
     * /accounts/{id}:
     *   get:
     *     tags:
     *       - Accounts
     *     summary: Get account by ID
     *     description: Returns a single account by its identifier.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Account ID
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Account found
     *         content:
     *           application/json:
     *             schema:
     *              $ref: '#/components/schemas/response/AccountResponse'
     *       404:
     *         description: Account not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.get('/:id', AuthorizeMiddleware(['authentication.accounts.reader']), controller.getById.bind(controller));

    /**
     * @openapi
     * /accounts/{id}:
     *   put:
     *     tags:
     *       - Accounts
     *     summary: Update account
     *     description: Updates account information.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Account ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/update/AccountUpdate'
     *     responses:
     *       200:
     *         description: Account updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/response/AccountResponse'
     *       400:
     *         description: Validation error
     *       404:
     *         description: Account not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.put('/:id', AuthorizeMiddleware(['authentication.accounts.update']), validateSchema(UpdateAccountSchema), controller.update.bind(controller));

    /**
     * @openapi
     * /accounts/{id}:
     *   delete:
     *     tags:
     *       - Accounts
     *     summary: Delete account
     *     description: Soft deletes a account. Use hard delete only if explicitly configured.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: Account ID
     *         schema:
     *           type: string
     *     requestBody:
     *       required: false
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/delete/AccountDelete'
     *     responses:
     *       200:
     *         description: Account deleted successfully
     *       404:
     *         description: Account not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.delete('/:id', AuthorizeMiddleware(['authentication.accounts.delete']), validateSchema(DeleteAccountSchema), controller.delete.bind(controller));

    return { accountRoutes: router, accountRepository: repository };
}
