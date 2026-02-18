import type { Role } from "./role.js";
import { Service } from "./service.js";
import { User } from "./user.js";

export interface IPermission {
    code: string,
    service: string,
}

export interface IAccount {
    id?: number;
    accountTypeId: number;
    code: string;
    type?: User | Service | null;
    role: Role;
    isActive?: boolean;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}

export class Account {
    readonly id: number;
    accountTypeId: number;
    code: string;
    type: User | Service | null;
    role: Role;
    isActive: boolean;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date | null;
    deletedAt: Date | null;

    constructor(account: IAccount) {
        this.id = account.id ?? Date.now();
        this.accountTypeId = account.accountTypeId;
        this.code = account.code;
        this.type = account.type instanceof User ? account.type as User : account.type instanceof Service ? account.type as Service : null;
        this.role = account.role;
        this.isActive = account.isActive ?? true;
        this.isDeleted = account.isDeleted ?? false;
        this.createdAt = account.createdAt ?? new Date();
        this.updatedAt = account.createdAt ?? null;
        this.deletedAt = account.deletedAt ?? null;
    }
}