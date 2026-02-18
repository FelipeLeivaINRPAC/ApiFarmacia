import { AuthController } from '../../infrastructure/http/controllers/AuthController.js';
import Router from 'express';
import type { IServiceRepository } from '../../domain/repositories/IServiceRepository.js';
import type { IAccountRepository } from '../../domain/repositories/IAccountRepository.js';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { Logger } from '../../domain/logger/Logger.js';

export async function buildAuthRoutes(
    accountRepository: IAccountRepository,
    userRepository: IUserRepository,
    serviceRepository: IServiceRepository,
    logger: Logger
) {
    const router = Router();
    const controller = new AuthController(
        accountRepository,
        userRepository,
        serviceRepository,
        logger
    );
    
    /**
     * @openapi
     * /auth/login:
     *   post:
     *     tags:
     *       - Auth
     *     summary: User login
     *     security: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *                 example: admin@email.com
     *               password:
     *                 type: string
     *                 example: secret123
     *     responses:
     *       200:
     *         description: Login success
     *       401:
     *         description: Invalid credentials
     *       500:
     *         description: Internal server error
     */
    router.post('/login', controller.login.bind(controller));
    router.post('/refresh', controller.refresh.bind(controller));
    
    return router;
}