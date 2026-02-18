import { messages } from "../../config/validationMessages.js";
import type { Permission } from "../../domain/entities/permission.js";
import type { Role } from "../../domain/entities/role.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import AES from "../../infrastructure/security/AES.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class UpdateRole {
    constructor (
        private roleRepository: IRoleRepository,
        private permissionRepository: IPermissionRepository
    ) { }

    public async execute (id: number, data: Partial<Role>): Promise<Role> {
        const role = await this.roleRepository.getById(id);

        if (!role) {
            throw new HttpError(messages.response.errors.role.not_found, 404);
        }

        if (data.name !== undefined) role.name = data.name;
        if (data.description !== undefined) role.description = data.description;
        if (data.isActive !== undefined) role.isActive = data.isActive;

        const idPermissions = data.permissions ?? [];
        const permissions: Permission[] = [];

        for (const idEncrypted of idPermissions) {
            const id = Number(AES.decrypt(idEncrypted.toString()));
            const permission = await this.permissionRepository.getById(id);

            if (permission) {
                permissions.push(permission);
            }
        }

        if (permissions.length > 0) {
            role.permissions = permissions;
        }

        role.updatedAt = new Date();

        return await this.roleRepository.update(id, role);
    }
}