import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { messages } from "../../../config/validationMessages.js";
import { Role } from "../../../domain/entities/role.js";
import type { InMemoryDatabase } from "../../../application/database/initInMemoryDatabase.js";
import type { IRoleRepository } from "../../../domain/repositories/IRoleRepository.js";
import type { Permission } from "../../../domain/entities/permission.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class RoleRepository implements IRoleRepository {
    constructor(
        private readonly db: InMemoryDatabase,
        private logger: Logger
    ) { }

    async getAll(): Promise<Role[]> {
        const operation = 'GetAllRoles';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const data = this.db.roles;
            end({ operation, success: 'true' });
            
            return data;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching roles records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<Role | null> {
        const operation = 'GetRoleById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const role = await this.findById(id);
            end({ operation, success: 'true' });
    
            return role;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a role by id',
                { id, operation, error }
            );

            throw error;
        }
    }

    async getByName(name: string): Promise<Role | null> {
        const operation = 'GetRoleByName';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const role = this.db.roles.find(role => role.name === name) ?? null;
            end({ operation, success: 'true' });
    
            return role;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a role by name',
                { name, operation, error }
            );

            throw error;
        }

    }

    async save(data: Role): Promise<Role> {
        const operation = 'CreateRole';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            this.db.roles.push(data);
            end({ operation, success: 'true' });
    
            return data;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error creating a role',
                { operation, error }
            );

            throw error;
        }
    }

    async update(id: number, data: Role): Promise<Role> {
        const operation = 'UpdateRole';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const role = await this.findById(id);
    
            if (!role) {
                end({ operation, success: 'false' });
                throw new Error(messages.response.errors.role.not_found);
            }
    
            if (role.permissions.length > 0) {
                await this.syncPermissions(id, role.permissions);
            }
    
            Object.assign(role, {
                ...data,
                id: role.id,
                createdAt: role.createdAt
            });
    
            end({ operation, success: 'true' });
    
            return role;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a role',
                { operation, error }
            );

            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeleteRole';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const role = await this.findById(id);
            
            if (!role) {
                end({ operation, success: 'false' });
                throw new Error(messages.response.errors.role.not_found);
            }
    
            const index = this.db.roles.findIndex(item => item.id == role.id);
            this.db.roles.splice(index, 1);
    
            end({ operation, success: 'true' });
    
            return true;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a role record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async syncPermissions(idRole: number, permissions: Permission[]): Promise<void> {
        permissions.forEach(permission => {
            this.db.roles_permissions.push({
                role_id: idRole,
                permission_id: permission.id
            });
        });
    }

    private async findById(id: number): Promise<Role | null> {
        return this.db.roles.find(role => role.id == id) ?? null;
    }
}