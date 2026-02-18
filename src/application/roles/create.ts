import { messages } from "../../config/validationMessages.js";
import type { Permission } from "../../domain/entities/permission.js";
import { Role } from "../../domain/entities/role.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import AES from "../../infrastructure/security/AES.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class CreateRole {
    constructor (
        private roleRepository: IRoleRepository,
        private permissionRepository: IPermissionRepository
    ) {}

    async execute(data: Partial<Role>): Promise<Role> {
        const role = await this.roleRepository.getByName(data.name!);

        if (!role) {
            const listPermissions = data.permissions ?? [];
            const permissions: Permission[] = [];

            for (const idEncrypted of listPermissions) {
                const id = Number(AES.decrypt(idEncrypted.toString()));
                const permission = await this.permissionRepository.getById(id);

                if (permission) {
                    permissions.push(permission);
                }
            }

            const newRole = new Role({
                name: data.name!,
                description: data.description!,
                permissions,
                isActive: data.isActive
            });
            return await this.roleRepository.save(newRole);

        } else {
            throw new HttpError(messages.response.errors.role.repeated, 409);
        }
    }
}