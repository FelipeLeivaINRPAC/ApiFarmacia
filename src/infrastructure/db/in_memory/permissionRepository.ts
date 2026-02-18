import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { messages } from "../../../config/validationMessages.js";
import { Permission } from "../../../domain/entities/permission.js";
import type { InMemoryDatabase } from "../../../application/database/initInMemoryDatabase.js";
import type { IPermissionRepository } from "../../../domain/repositories/IPermissionRepository.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class PermissionRepository implements IPermissionRepository {
    constructor(
        private readonly db: InMemoryDatabase,
        private logger: Logger
    ) {}
    
    async getAll(): Promise<Permission[]> {
        const operation = 'GetAllPermissions';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const data = this.db.permissions;
            end({ operation, success: 'true' });
            
            return data;
            
        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching permissions records',
                { operation, error }
            );

            throw error;
        }

    }

    async getById(id: number): Promise<Permission|null> {
        const operation = 'GetPermissionById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const permission = await this.findById(id);
            end({ operation, success: 'true' });
            
            return permission;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by id',
                { id, operation, error }
            );

            throw error;
        }

    }

    async getByCode(code: string): Promise<Permission | null> {
        const operation = 'GetPermissionsByCode';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const service = this.db.permissions.find(service => service.code === code) ?? null;
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by code',
                { code, operation, error }
            );

            throw error;
        }
    }

    async getByService(service: string): Promise<Permission|null> {
        const operation = 'GetPermissionsByService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const serviceObj = this.db.permissions.find(item => item.service === service) ?? null;
            end({ operation, success: 'true' });
    
            return serviceObj;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by service',
                { service, operation, error }
            );

            throw error;
        }
    }

    async save(data: Permission): Promise<Permission> {
        const operation = 'CreatePermission';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            this.db.permissions.push(data);
            await this.syncPermissions(data);

            end({ operation, success: 'true' });
    
            return data;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error creating a permission',
                { operation, error }
            );

            throw error;
        }

    }

    async update(id: number, data: Permission): Promise<Permission> {
        const operation = 'UpdatePermission';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const permission = await this.findById(id);
    
            if (!permission) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.permission.not_found, 404);
            }
    
            Object.assign(permission, {
                ...data,
                id: permission.id,
                createdAt: permission.createdAt
            });
    
            end({ operation, success: 'true' });
    
            return permission;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a permission',
                { operation, error }
            );

            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeletePermission';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const permission = this.db.permissions.find(permission => permission.id == id);
    
            if (!permission) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.permission.not_found, 404);
            }
    
            const index = this.db.permissions.findIndex(permission => permission.id == id);
            this.db.permissions.splice(index, 1);
    
            end({ operation, success: 'true' });
    
            return true;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a permission',
                { operation, error }
            );

            throw error;
        }
    }

    private async findById(id: number): Promise<Permission | null> {
        return this.db.permissions.find(permission => permission.id == id) ?? null;
    }

    private async syncPermissions(permission: Permission): Promise<void> {
        /**
         * by default the new permissions was added to the SuperAdmin
         */
        this.db.roles_permissions.push({
            role_id: 1,
            permission_id: permission.id
        });
    }
}