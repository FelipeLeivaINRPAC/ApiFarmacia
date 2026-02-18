import type { Role } from "../entities/role.js";
import type { User } from "../entities/user.js";

export interface IUserRepository {
    getAll(): Promise<User[]>;
    getById(id: number, includeDeleted?: boolean): Promise<User | null>;
    getByEmail(email: string): Promise<User | null>;
    getByRut(rut: number): Promise<User | null>;
    getByAccountId(id: number): Promise<User|null>;
    save(data: User, role: Role): Promise<User>;
    update(id: number, data: Partial<User>): Promise<User>;
    delete(id: number): Promise<boolean>;
}