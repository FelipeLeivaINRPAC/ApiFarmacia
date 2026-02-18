
import { messages } from '../../../config/validationMessages.js';
import Crypto from '../../security/AES.js';
import getParam from '../../utils/getParams.js';
import type { IAccountRepository } from '../../../domain/repositories/IAccountRepository.js';
import type { Request, Response } from 'express';
import { GetAllAccounts } from '../../../application/accounts/getAll.js';
import { AccountResponseDto } from '../../../server/dto/account/AccountResponse.dto.js';
import { GetAccount } from '../../../application/accounts/get.js';
import type { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import type { IServiceRepository } from '../../../domain/repositories/IServiceRepository.js';
import { UpdateAccount } from '../../../application/accounts/update.js';
import { DeleteAccount } from '../../../application/accounts/delete.js';
import type { Logger } from '../../../domain/logger/Logger.js';

export class AccountController {
    constructor (
        private accountRepository: IAccountRepository,
        private userRepository: IUserRepository,
        private serviceRepository: IServiceRepository,
        private logger: Logger
    ) {}

    async getAll(req: Request, res: Response) {
        this.logger.info('Fetching all accounts');

        try {
            const useCase = new GetAllAccounts(this.accountRepository, this.userRepository, this.serviceRepository);
            const data = await useCase.execute();

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(account => new AccountResponseDto(account))
            });

        } catch (error) {
            this.logger.error(
                'Error getting all accounts',
                { error, route: 'GET /accounts' }
            );

            throw error;
        }
    }
    
    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Get a account by ID',
                { accountId: id, encryptedId: idEncrypted },
            );
            
            const useCase = new GetAccount(this.accountRepository, this.userRepository, this.serviceRepository);
            const data = await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new AccountResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error getting a account by ID',
                { error, route: 'GET /accounts/:id' }
            );

            throw error;
        }
    }
    
    async update(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Updating the account',
                { body: req.body, accountId: id, encryptedId: idEncrypted },
            );

            const useCase = new UpdateAccount(this.accountRepository);
            const data = await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new AccountResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error updating a account',
                { error, route: 'PUT /accounts/:id' }
            );

            throw error;
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Deleting the account',
                { body: req.body, accountId: id, encryptedId: idEncrypted },
            );

            const useCase = new DeleteAccount(this.accountRepository, this.userRepository, this.serviceRepository);
            await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
            });

        } catch (error) {
            this.logger.error(
                'Error deleting a account',
                { error, route: 'DELETE /accounts/:id' }
            );

            throw error;
        }
    }
}