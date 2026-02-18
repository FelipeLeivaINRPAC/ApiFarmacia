import type { Account } from "../entities/account.js";

export interface IAccountRepository {
    getAll(): Promise<Account[]>;
    getById(id: number, includeDeleted?: boolean): Promise<Account | null>;
    update(id: number, data:Account): Promise<Account>;
    delete(id: number, hardDelete?:boolean): Promise<boolean>;
}