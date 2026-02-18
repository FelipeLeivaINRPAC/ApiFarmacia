import type { Role } from "../entities/role.js";
import type { Service } from "../entities/service.js";

export interface IServiceRepository {
    getAll(): Promise<Service[]>;
    getById(id: number): Promise<Service|null>;
    getByApiKey(apiKey: string): Promise<Service|null>;
    getByAccountId(accountId: number): Promise<Service|null>;
    getByName(name: string): Promise<Service|null>;
    save(data: Service, role: Role): Promise<Service>;
    update(id: number, data: Service): Promise<Service>;
    delete(id: number): Promise<boolean>;
}