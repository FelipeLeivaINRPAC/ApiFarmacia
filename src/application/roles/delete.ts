import { messages } from "../../config/validationMessages.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class DeleteRole {
    constructor (private repository: IRoleRepository) { }

    public async execute(id: number): Promise<boolean> {
        const role = await this.repository.getById(id);

        if (!role) {
            throw new HttpError(messages.response.errors.role.not_found, 404);
        }

        return await this.repository.delete(id);
    }
}