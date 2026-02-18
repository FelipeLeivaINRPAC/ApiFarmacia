import { messages } from "../../config/validationMessages.js";
import type { Role } from "../../domain/entities/role.js";
import { Service } from "../../domain/entities/service.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";
import crypto from "crypto";
import { addDays } from 'date-fns';

export class CreateService {
    constructor(
        private serviceRepository: IServiceRepository,
        private roleRepository: IRoleRepository
    ) {}

    async execute(data: Partial<Service>, roleId: number): Promise<{service: Service, role: Role}> {
        const service = await this.serviceRepository.getByName(data.name!);
        const role = await this.roleRepository.getById(roleId);

        if (service) {
            throw new HttpError(messages.response.errors.service.repeated, 409);
        }

        if (!role) {
            throw new HttpError(messages.response.errors.role.not_found, 404);
        }

        const today = new Date();
        const expireAt = addDays(today, 30);
        const hash = crypto.randomBytes(32).toString('hex');

        const newService = new Service({
            name: data.name!,
            apiKeyHash: hash,
            expireAt,
            accountId: 0
        });

        return {
            service: await this.serviceRepository.save(newService, role),
            role,
        }
    }
}