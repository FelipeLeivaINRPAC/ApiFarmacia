import { messages } from "../../config/validationMessages.js";
import type { Service } from "../../domain/entities/service.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class GetService {
    constructor (private repository: IServiceRepository) {}

    async execute(id: number): Promise<Service> {
        const service = await this.repository.getById(id);

        if (!service) {
            throw new HttpError(messages.response.errors.service.not_found, 404);
        }

        return service;
    }
}