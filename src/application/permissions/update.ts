import { messages } from "../../config/validationMessages.js";
import type { Permission } from "../../domain/entities/permission.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class UpdatePermission {
    constructor(private respository: IPermissionRepository) { }

    async execute(id: number, data: Permission): Promise<Permission> {
        const permission = await this.respository.getById(id);

        if (!permission) {
            throw new HttpError(messages.response.errors.permission.not_found, 404);
        }

        return await this.respository.update(id, data);
    }
}