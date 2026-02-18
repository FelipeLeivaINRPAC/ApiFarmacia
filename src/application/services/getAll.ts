import type { Service } from "../../domain/entities/service.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";

export class GetAllServices {
    constructor(private repository: IServiceRepository) {}

    async execute(): Promise<Service[]> {
        return await this.repository.getAll();
    }
}