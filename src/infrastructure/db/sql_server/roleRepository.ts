import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { messages } from "../../../config/validationMessages.js";
import { Role } from "../../../domain/entities/role.js";
import type { ConnectionPool, IResult } from "mssql";
import type { IRoleRepository } from "../../../domain/repositories/IRoleRepository.js";
import type { Permission } from "../../../domain/entities/permission.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class RoleRepository implements IRoleRepository {
    constructor(
        private pool: ConnectionPool,
        private logger: Logger
    ) {}

    async getAll(): Promise<Role[]> {
        const operation = 'GetAllRoles';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result: IResult<any> = await this.pool.request()
            .query(`
                SELECT
                    id,
                    name,
                    description,
                    is_active AS isActive,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    roles;
            `);

            const roles = result.recordset.map(row =>
                new Role({
                    id: row.id,
                    name: row.name,
                    description: row.description,
                    isActive: row.isActive,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt,
                    permissions: []
                })
            );
            end({ operation, success: 'true' });

            return roles;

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
            const result = await this.pool.request()
            .input("id", id)
            .query(`
                SELECT
                    r.id,
                    r.name,
                    r.description,
                    r.is_active AS isActive,
                    r.created_at AS createdAt,
                    r.updated_at AS updatedAt,
                    (
                        SELECT
                            p.id,
                            p.code,
                            p.description,
                            p.is_active AS isActive
                        FROM
                            role_permissions AS rp
                            INNER JOIN permissions p ON p.id = rp.permission_id
                        WHERE
                            rp.role_id = r.id
                        FOR JSON PATH
                    ) AS permissions
                FROM roles r
                WHERE
                    r.id = @id;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const role = new Role({
                id: row.id,
                name: row.name,
                description: row.description,
                isActive: row.isActive,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                permissions: row.permissions ? JSON.parse(row.permissions) : [],
            });
            end({ operation, success: 'true' });

            return role;

        } catch (error: any) {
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
            const result = await this.pool.request()
            .input("name", name)
            .query(`
                SELECT
                    r.id,
                    r.name,
                    r.description,
                    r.is_active AS isActive,
                    r.created_at AS createdAt,
                    r.updated_at AS updatedAt,
                    (
                        SELECT
                            p.id,
                            p.code,
                            p.description,
                            p.is_active AS isActive
                        FROM
                            role_permissions AS rp
                            INNER JOIN permissions p ON p.id = rp.permission_id
                        WHERE
                            rp.role_id = r.id
                        FOR JSON PATH
                    ) AS permissions
                FROM
                    roles r
                WHERE
                    r.name = @name;
            `);

            const row = result.recordset[0];
            
            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const role = new Role({
                id: row.id,
                name: row.name,
                description: row.description,
                isActive: row.isActive,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                permissions: row.permissions ? JSON.parse(row.permissions) : [],
            });
            end({ operation, success: 'true' });

            return role;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a role by name',
                { name, operation, error }
            );

            throw error;
        }
    }

    async save(data: Partial<Role>): Promise<Role> {
        const operation = 'CreateRole';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("name", data.name)
            .input("description", data.description)
            .input("is_active", data.isActive ? 1 : 0)
            .input("created_at", data.createdAt)
            .input("updated_at", data.updatedAt)
            .query(`
                INSERT INTO
                    roles (
                        name,
                        description,
                        is_active,
                        created_at,
                        updated_at
                    )
                OUTPUT INSERTED.id
                VALUES (
                    @name,
                    @description,
                    @is_active,
                    @created_at,
                    @updated_at
                );
            `);

            const insertedId = result.recordset[0].id;
            const role = await this.getById(insertedId) as Role;

            if (data.permissions!.length > 0) {
                await this.syncPermissions(role.id, data.permissions!);
            }

            end({ operation, success: 'true' });

            return role;

        } catch (error: any) {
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
            await this.pool.request()
            .input("id", id)
            .input("name", data.name)
            .input("description", data.description)
            .input("is_active", data.isActive ? 1 : 0)
            .input("created_at", data.createdAt)
            .input("updated_at", data.updatedAt)
            .query(`
                UPDATE
                    roles
                SET
                    name = @name,
                    description = @description,
                    is_active = @is_active,
                    created_at = @created_at
                    updated_at = @updated_at
                WHERE id = @id;
            `);

            if (data.permissions.length > 0) {
                await this.syncPermissions(id, data.permissions);
            }

            const role = await this.getById(id) as Role;
            end({ operation, success: 'true' });

            return role;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a role record',
                { id, operation, error }
            );

            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeleteRole';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const role = await this.getById(id);

            if (!role) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.role.not_found, 404);
            }

            await this.pool.request()
            .input("id", id)
            .query(`
                DELETE FROM
                    roles
                WHERE
                    id = @id;
            `);
            
            end({ operation, success: 'true' });

            return true;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a role record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async syncPermissions(idRole: number, permissions: Permission[]): Promise<void> {
        await this.pool.request()
        .input("roleId", idRole)
        .query(`
            DELETE FROM
                role_permissions
            WHERE
                role_id = @roleId;
        `);

        for (const permission of permissions) {
            await this.pool.request()
            .input("roleId", idRole)
            .input("permissionId", permission.id)
            .query(`
                INSERT INTO role_permissions (
                    role_id,
                    permission_id
                ) VALUES (
                    @roleId,
                    @permissionId
                );
            `);
        }
    }
}