import type { Request, Response } from 'express';
import { Login } from '../../../application/auth/login.js';
import type { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { messages } from '../../../config/validationMessages.js';
import { RefreshToken } from '../../../application/auth/refreshToken.js';
import { HttpError } from '../../utils/httpError.js';
import type { IServiceRepository } from '../../../domain/repositories/IServiceRepository.js';
import type { IAccountRepository } from '../../../domain/repositories/IAccountRepository.js';
import type { Logger } from '../../../domain/logger/Logger.js';

export class AuthController {
    constructor (
        private accountRepository: IAccountRepository,
        private userRepository: IUserRepository,
        private serviceRepository: IServiceRepository,
        private logger: Logger
    ){ }

    async login(req: Request, res: Response) {
        try {
            const headers = req.headers;
            const apiKey = headers["x-api-key"] as string | undefined;

            if (apiKey) {
                this.logger.info('Attempting login with API key', { apiKey });
            } else {
                this.logger.info('Attempting login with email and password', { email: req.body.email });
            }

            const useCase = new Login(this.accountRepository, this.userRepository, this.serviceRepository);
            const data = await useCase.execute(headers, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data
            });

        } catch (error) {
            this.logger.error(
                'Error logging in',
                { error, route: 'POST /auth/login' }
            );

            throw error;
        }
    }

    async refresh(req: Request, res: Response) {
        try {
            this.logger.info('Attempting refresh token');

            const authHeader = req.headers.authorization;

            if (!authHeader?.startsWith('Bearer ')) {
                throw new HttpError(messages.response.errors.auth.unauthorized, 401);
            }

            const refreshToken = authHeader.replace('Bearer ', '');
            const useCase = new RefreshToken(this.accountRepository);
            const data = await useCase.execute(refreshToken);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data
            });

        } catch (error) {
            this.logger.error(
                'Error refreshing token',
                { error, route: 'POST /auth/refresh' }
            );

            throw error;
        }
    }
}