import { messages } from "../../config/validationMessages.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class DeletePermission {
    constructor(private repository: IPermissionRepository) { }

    async execute(id: number): Promise<boolean> {
        const permission = await this.repository.getById(id);
        
        if (!permission) {
            throw new HttpError(messages.response.errors.permission.not_found, 404);
        }

        return await this.repository.delete(id);
    }
}