import { GetAllPermissions } from "../../../application/permissions/getAll.js";
import { messages } from "../../../config/validationMessages.js";
import type { IPermissionRepository } from "../../../domain/repositories/IPermissionRepository.js";
import type { Request, Response } from "express";
import { GetPermission } from "../../../application/permissions/get.js";
import { CreatePermission } from "../../../application/permissions/create.js";
import { UpdatePermission } from "../../../application/permissions/update.js";
import { DeletePermission } from "../../../application/permissions/delete.js";
import Crypto from "../../security/AES.js";
import getParam from "../../utils/getParams.js";
import { PermissionResponseDto } from "../../../server/dto/permission/PermissionResponse.dto.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class PermissionController {
    constructor (
        private repository: IPermissionRepository,
        private logger: Logger
    ) {}

    async getAll(req: Request, res: Response) {
        this.logger.info('Fetching all permissions');

        try {
            const useCase = new GetAllPermissions(this.repository);
            const data = await useCase.execute();

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(permission => new PermissionResponseDto(permission))
            });

        } catch (error) {
            this.logger.error(
                'Error getting all permissions',
                { error, route: 'GET /permissions' }
            );
            throw error;
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Get a permission by ID',
                { permissionId: id, encryptedId: idEncrypted },
            );

            const useCase = new GetPermission(this.repository);
            const data = await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new PermissionResponseDto(data)
            });

        } catch (error: unknown) {
            this.logger.error(
                'Error getting a permission by ID',
                { error, route: 'GET /permissions/:id' }
            );

            throw error;
        }
    }

    async create(req: Request, res: Response) {
        this.logger.info(
            'Creating a new permission',
            { body: req.body }
        );

        try {
            const useCase = new CreatePermission(this.repository);
            const data = await useCase.execute(req.body);

            return res.status(201).json({
                success: true,
                message: messages.response.ok,
                data: new PermissionResponseDto(data)
            });

        } catch (error) {
            this.logger.error(
                'Error creating a new permission',
                { error, route: 'POST /permissions' }
            );

            throw error;
        }
    }

    async update(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Updating the permission',
                { body: req.body, permissionId: id, encryptedId: idEncrypted },
            );

            const useCase = new UpdatePermission(this.repository);
            const data = await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new PermissionResponseDto(data)
            });

        } catch (error: unknown) {
            this.logger.error(
                'Error updating a permission',
                { error, route: 'PUT /permissions/:id' }
            );

            throw error;
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(Crypto.decrypt(idEncrypted));

            this.logger.info(
                'Deleting the permission',
                { body: req.body, permissionId: id, encryptedId: idEncrypted },
            );

            const useCase = new DeletePermission(this.repository);
            await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
            });

        } catch (error: unknown) {
            this.logger.error(
                'Error deleting a permission',
                { error, route: 'DELETE /permissions/:id' }
            );
            
            throw error;
        }
    }
}