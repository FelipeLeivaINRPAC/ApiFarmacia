import { messages } from "../../../config/validationMessages.js";
import type { Request, Response } from "express";
import type { IServiceRepository } from "../../../domain/repositories/IServiceRepository.js";
import getParam from "../../utils/getParams.js";
import { ServiceResponseDto } from "../../../server/dto/service/ServiceResponse.dto.js";
import AES from "../../security/AES.js";
import { GetAllServices } from "../../../application/services/getAll.js";
import { GetService } from "../../../application/services/get.js";
import { CreateService } from "../../../application/services/create.js";
import { UpdateService } from "../../../application/services/update.js";
import type { IRoleRepository } from "../../../domain/repositories/IRoleRepository.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class ServiceController {
    constructor (
        private serviceRepository: IServiceRepository,
        private roleRepository: IRoleRepository,
        private logger: Logger
    ) {}

    async getAll(req: Request, res: Response) {
        this.logger.info('Fetching all services');
        
        try {
            const useCase = new GetAllServices(this.serviceRepository);
            const data = await useCase.execute();

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: data.map(service => new ServiceResponseDto({
                    service: service
                }))
            });

        } catch (error: unknown) {
            this.logger.error(
                'Error getting all services',
                { error, route: 'GET /services' }
            );

            throw error;
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const idEncrypted = getParam(req.params.id, '-1');
            const id = Number(AES.decrypt(idEncrypted));
            
            this.logger.info(
                'Get a service by ID',
                { serviceId: id, encryptedId: idEncrypted },
            );

            const useCase = new GetService(this.serviceRepository);
            const data = await useCase.execute(id);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new ServiceResponseDto({
                    service: data
                })
            });

        } catch (error) {
            this.logger.error(
                'Error getting a service by ID',
                { error, route: 'GET /services/:id' }
            );

            throw error;
        }
    }

    async create(req: Request, res: Response) {
        try {
            const idRoleEncrypted = req.body.roleId ?? '-1';
            const roleId = Number(AES.decrypt(idRoleEncrypted));

            this.logger.info(
                'Creating a new service',
                { body: req.body, roleId, encryptedRoleId: idRoleEncrypted }
            );

            const useCase = new CreateService(this.serviceRepository, this.roleRepository);
            const data = await useCase.execute(req.body, roleId);

            return res.status(201).json({
                success: true,
                message: messages.response.ok,
                data: new ServiceResponseDto(data)
            });

        } catch (error: unknown) {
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
            const id = Number(AES.decrypt(idEncrypted));

            this.logger.info(
                'Updating the service',
                { body: req.body, serviceId: id, encryptedId: idEncrypted },
            );

            const useCase = new UpdateService(this.serviceRepository);
            const data = await useCase.execute(id, req.body);

            return res.status(200).json({
                success: true,
                message: messages.response.ok,
                data: new ServiceResponseDto({
                    service: data
                })
            });

        } catch (error: unknown) {
            this.logger.error(
                'Error updating a user',
                { error, route: 'PUT /users/:id' }
            );

            throw error;
        }
    }
}