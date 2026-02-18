import type { Role } from "../../../domain/entities/role.js";
import Crypto from "../../../infrastructure/security/AES.js";
import { PermissionResponseDto } from "../permission/PermissionResponse.dto.js";

export class RoleResponseDto {
    id: string;
    name: string;
    description: string;
    permissions: PermissionResponseDto[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(role: Role) {
        this.id = Crypto.encrypt(role.id);
        this.name = role.name;
        this.description = role.description;
        this.permissions = role.permissions?.map(p => new PermissionResponseDto(p)) ?? [];
        this.isActive = role.isActive;
        this.createdAt = role.createdAt;
        this.updatedAt = role.updatedAt;
    }
}