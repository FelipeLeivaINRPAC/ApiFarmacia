import type { Permission } from "../../domain/entities/permission.js";
import type { IPermissionRepository } from "../../domain/repositories/IPermissionRepository.js";

export class GetAllPermissions {
    constructor (private repository: IPermissionRepository) { }

    async execute(): Promise<Permission[]> {
        return await this.repository.getAll();
    }
}