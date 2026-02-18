import type { Role } from "../../../domain/entities/role.js";
import type { Service } from "../../../domain/entities/service.js";
import Crypto from "../../../infrastructure/security/AES.js";

export class ServiceResponseDto {
  id: string;
  name: string;
  apiKeyHash: string;
  expireAt: Date;
  accountId: string;
  role: string;
  createdAt: Date;
  updatedAt: Date | null;

  constructor(data: {service: Service, role?: Role | null}) {
    this.id = Crypto.encrypt(data.service.id);
    this.name = data.service.name;
    this.apiKeyHash = data.service.apiKeyHash;
    this.expireAt = data.service.expireAt;
    this.accountId = Crypto.encrypt(data.service.accountId);
    this.role = data.role?.name ?? 'Sin Role';
    this.createdAt = data.service.createdAt;
    this.updatedAt = data.service.updatedAt;
  }
}