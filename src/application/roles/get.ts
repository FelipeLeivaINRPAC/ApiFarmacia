import { messages } from "../../config/validationMessages.js";
import type { Role } from "../../domain/entities/role.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class GetRole {
    constructor (private repository: IRoleRepository) { }

    async execute(id: number): Promise<Role> {
        const role = await this.repository.getById(id);

        if (!role) {
            throw new HttpError(messages.response.errors.role.not_found, 404);
        }

        return role;
    }
}