import type { Role } from "../../domain/entities/role.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";

export class GetAllRoles {
    constructor(private repository: IRoleRepository ) { }

    async execute(): Promise<Role[]> {
        return await this.repository.getAll();
    }
}