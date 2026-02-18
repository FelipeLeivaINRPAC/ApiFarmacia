import type { Request, Response } from 'express';
import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import { CreateUser } from '../../../application/users/create.js';
import { GetAllUsers } from '../../../application/users/getAll.js';
import { UpdateUser } from '../../../application/users/update.js';
import { GetUser } from '../../../application/users/get.js';
import Crypto from '../../security/AES.js';
import { messages } from '../../../config/validationMessages.js';
import getParam from '../../utils/getParams.js';
import { UserResponseDto } from '../../../server/dto/user/UserResponse.dto.js';
import type { IRoleRepository } from '../../../domain/repositories/IRoleRepository.js';
import AES from '../../security/AES.js';
import type { Logger } from '../../../domain/logger/Logger.js';

export class UserController {
    constructor (
        private userRepository: IUserRepository,
        private roleRepository: IRoleRepository,
        private logger: Logger
    ) {}

    async getAll(req: Request, res: Response) {
        this.logger.info('Fetching all users');

        try {
            const useCase = new GetAllUsers(this.userRepository);
            const data = await useCase.execute();

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(user => new UserResponseDto({
                    user,
                }))
            });

        } catch (error) {
            this.logger.error(
                'Error getting all users',
                { error, route: 'GET /users' }
            );

            throw error;
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Get a user by ID',
                { userId: id, encryptedId: idEncrypted },
            );
            
            const useCase = new GetUser(this.userRepository);
            const data = await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new UserResponseDto({
                    user: data
                })
            });

        } catch (error) {
            this.logger.error(
                'Error getting a user by ID',
                { error, route: 'GET /users/:id' }
            );

            throw error;
        }
    }

    async create(req: Request, res: Response) {
        
        try {
            const idRoleEncrypted = req.body.roleId ?? '-1';
            const roleId = Number(AES.decrypt(idRoleEncrypted));
            
            this.logger.info(
                'Creating a new user',
                { body: req.body, roleId, encryptedRoleId: idRoleEncrypted }
            );
            
            const useCase = new CreateUser(this.userRepository, this.roleRepository);
            const data = await useCase.execute(req.body, roleId);

            return res.status(201).json({
                success: true,
                message: messages.response.ok,
                data: new UserResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error creating a new user',
                { error, route: 'POST /users' }
            );

            throw error;
        }
    }

    async update(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));
            
            this.logger.info(
                'Updating the user',
                { body: req.body, userId: id, encryptedId: idEncrypted },
            );
            
            const useCase = new UpdateUser(this.userRepository);
            const data = await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new UserResponseDto({
                    user: data
                })
            });

        } catch (error) {
            this.logger.error(
                'Error updating a user',
                { error, route: 'PUT /users/:id' }
            );

            throw error;
        }
    }
}