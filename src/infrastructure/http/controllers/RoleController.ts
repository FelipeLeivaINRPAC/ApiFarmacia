import { GetRole } from "../../../application/roles/get.js";
import { GetAllRoles } from "../../../application/roles/getAll.js";
import { messages } from "../../../config/validationMessages.js";
import type { IRoleRepository } from "../../../domain/repositories/IRoleRepository.js";
import type { Request, Response } from "express";
import Crypto from "../../security/AES.js";
import { CreateRole } from "../../../application/roles/create.js";
import { UpdateRole } from "../../../application/roles/update.js";
import { DeleteRole } from "../../../application/roles/delete.js";
import getParam from "../../utils/getParams.js";
import { RoleResponseDto } from "../../../server/dto/role/RoleResponse.dto.js";
import type { IPermissionRepository } from "../../../domain/repositories/IPermissionRepository.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class RoleController {
    constructor(
        private roleRepository: IRoleRepository,
        private permissionRepository: IPermissionRepository,
        private logger: Logger
    ) {}

    async getAll(req: Request, res: Response) {
        this.logger.info('Fetching all roles');

        try {
            const useCase = new GetAllRoles(this.roleRepository);
            const data = await useCase.execute();

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(role => new RoleResponseDto(role))
            });

        } catch (error) {
            this.logger.error(
                'Error getting all roles',
                { error, route: 'GET /roles' }
            );
            throw error;
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Get a role by ID',
                { roleId: id, encryptedId: idEncrypted },
            );

            const useCase = new GetRole(this.roleRepository);
            const data = await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new RoleResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error getting a role by ID',
                { error, route: 'GET /roles/:id' }
            );
            throw error;
        }
    }
    
    async create(req: Request, res: Response) {
        this.logger.info(
            'Creating a new role',
            { body: req.body }
        );

        try {
            const useCase = new CreateRole(this.roleRepository, this.permissionRepository);
            const data = await useCase.execute(req.body);

            return res.status(201).json({
                success: true,
                message: messages.response.ok,
                data: new RoleResponseDto(data)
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
                'Updating the role',
                { body: req.body, roleId: id, encryptedId: idEncrypted },
            );

            const useCase = new UpdateRole(this.roleRepository, this.permissionRepository);
            const data = await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new RoleResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error updating a user',
                { error, route: 'PUT /users/:id' }
            );
            throw error;
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Delete a role by ID',
                { roleId: id, encryptedId: idEncrypted },
            );

            const useCase = new DeleteRole(this.roleRepository);
            await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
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