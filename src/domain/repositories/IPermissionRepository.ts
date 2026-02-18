import type { Permission } from "../entities/permission.js";

export interface IPermissionRepository {
    getAll(): Promise<Permission[]>;
    getById(id: number): Promise<Permission | null>;
    getByService(service: string): Promise<Permission | null>;
    getByCode(code: string): Promise<Permission | null>;
    save(permission: Permission): Promise<Permission>;
    update(id: number, permission: Permission): Promise<Permission>;
    delete(id: number): Promise<boolean>;
}