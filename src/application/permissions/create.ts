import { messages } from "../../config/validationMessages.js";
import { Permission } from "../../domain/entities/permission.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class CreatePermission {
    constructor(private repository: IPermissionRepository) { }

    async execute(data: Permission): Promise<Permission> {
        const permissionByService = await this.repository.getByService(data.service);
        const permissionByCode = await this.repository.getByCode(data.code);

        const permission = permissionByService && permissionByCode ? permissionByCode : null;

        if (!permission) {
            const newPermission = new Permission({
                code: data.code,
                description: data.description,
                service: data.service,
                createdAt: data.createdAt
            });
            return await this.repository.save(newPermission);

        } else {
            throw new HttpError(messages.response.errors.permission.repeated, 409);
            
        }
    }
}