import type { Role } from "../entities/role.js";

export interface IRoleRepository {
    getAll(): Promise<Role[]>;
    getById(id: number): Promise<Role | null>;
    getByName(name: string): Promise<Role | null>;
    save(data: Role): Promise<Role>;
    update(id: number, role: Role): Promise<Role>;
    delete(id: number): Promise<boolean>;
}