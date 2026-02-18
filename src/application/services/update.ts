import { addDays } from "date-fns";
import { messages } from "../../config/validationMessages.js";
import { Service } from "../../domain/entities/service.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";
import crypto from "crypto";

export class UpdateService {
    constructor(private respository: IServiceRepository) { }

    async execute(id: number, data: Partial<Service>): Promise<Service> {
        const service = await this.respository.getById(id);

        if (!service) {
            throw new HttpError(messages.response.errors.service.not_found, 404);
        }

        if (data.name !== undefined) service.name = data.name;

        service.updatedAt = new Date();
        const today = new Date();
        const expireAt = addDays(today, 30);
        const hash = crypto.randomBytes(32).toString('hex');

        service.apiKeyHash = hash;
        service.expireAt = expireAt;

        return await this.respository.update(id, service);
    }
}