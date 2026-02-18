
import type { Account } from "../../../domain/entities/account.js";
import type { Service } from "../../../domain/entities/service.js";
import { User } from "../../../domain/entities/user.js";
import AES from "../../../infrastructure/security/AES.js";
import { ServiceResponseDto } from "../service/ServiceResponse.dto.js";
import { UserResponseDto } from "../user/UserResponse.dto.js";

export class AccountResponseDto {
    id: string;
    accountTypeId: string;
    code: string;
    type: UserResponseDto | ServiceResponseDto;
    role: string;
    permissions: string[];
    isActive: boolean;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date | null;
    deletedAt: Date | null;

    constructor(account: Account) {
        this.id = AES.encrypt(account.id);
        this.accountTypeId = AES.encrypt(account.accountTypeId);
        this.code = account.code;
        this.type = account.type instanceof User
            ? new UserResponseDto({user: account.type as User, role: account.role})
            : new ServiceResponseDto({service: account.type as Service, role: account.role});
        this.role = account.role.name;
        this.permissions = account.role.permissions.map(permission => permission.code);
        this.isActive = account.isActive;
        this.isDeleted = account.isDeleted;
        this.createdAt = account.createdAt;
        this.updatedAt = account.deletedAt;
        this.deletedAt = account.deletedAt;
    }
}