import type { Permission } from "./permission.js";

export interface IRole {
    id?: number,
    name: string,
    description: string,
    permissions: Permission[],
    isActive?: boolean,
    createdAt?: Date,
    updatedAt?: Date | null
}

export class Role {
    public id: number;
    public name: string;
    public description: string;
    public permissions: Permission[];
    public isActive: boolean;
    public createdAt: Date;
    public updatedAt: Date|null;

    constructor(role: IRole) {
        this.id = role.id ?? Date.now();
        this.name = role.name;
        this.description = role.description;
        this.permissions = role.permissions ?? [];
        this.isActive = role.isActive ?? true;
        this.createdAt = role.createdAt ?? new Date();
        this.updatedAt = role.updatedAt ?? null;
    }

    public async activate() {
        this.isActive = true;
        this.updatedAt = new Date();
    }

    public async deactivate() {
        this.isActive = false;
        this.updatedAt = new Date();
    }
}