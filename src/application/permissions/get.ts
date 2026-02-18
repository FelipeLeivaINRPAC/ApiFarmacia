import { messages } from "../../config/validationMessages.js";
import type { Permission } from "../../domain/entities/permission.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class GetPermission {
    constructor(private repository: IPermissionRepository) { }

    async execute(id: number): Promise<Permission> {
        const permission = await this.repository.getById(id);

        if (!permission) {
            throw new HttpError(messages.response.errors.permission.not_found, 404);
        }

        return permission;
    }
}