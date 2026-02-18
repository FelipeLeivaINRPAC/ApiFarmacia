import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import type { ConnectionPool, IResult } from "mssql";
import type { IPermissionRepository } from "../../../domain/repositories/IPermissionRepository.js";
import { Permission } from "../../../domain/entities/permission.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class PermissionRepository implements IPermissionRepository {
    constructor(
        private pool: ConnectionPool,
        private logger: Logger
    ) {}

    async getAll(): Promise<Permission[]> {
        const operation = 'GetAllPermissions';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result: IResult<Permission> = await this.pool.request()
            .query(`
                SELECT
                    id,
                    code,
                    description,
                    is_active AS isActive,
                    service,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    permissions;
            `);

            const permissions = result.recordset.map(row =>
                new Permission({
                    id: row.id,
                    code: row.code,
                    description: row.description,
                    isActive: row.isActive,
                    service: row.service,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt
                })
            );
            
            end({ operation, success: 'true' });

            return permissions;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching permissions records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<Permission | null> {
        const operation = 'GetPermissionById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("id", id)
            .query(`
                SELECT
                    id,
                    code,
                    description,
                    is_active AS isActive,
                    service,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    permissions
                WHERE
                    id = @id;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const permission = new Permission({
                id: row.id,
                code: row.code,
                description: row.description,
                isActive: row.isActive,
                service: row.service,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return permission;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by id',
                { id, operation, error }
            );

            throw error;
        }
    }

    async getByCode(code: string): Promise<Permission | null> {
        const operation = 'GetPermissionByCode';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("code", code)
            .query(`
                SELECT
                    id,
                    code,
                    description,
                    is_active AS isActive,
                    service,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    permissions
                WHERE
                    code = @code;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const permission = new Permission({
                id: row.id,
                code: row.code,
                description: row.description,
                isActive: row.isActive == 1 ? true : false,
                service: row.service,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt ?? null
            });

            end({ operation, success: 'true' });

            return permission;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by code',
                { code, operation, error }
            );

            throw error;
        }
    }

    async getByService(service: string): Promise<Permission | null> {
        const operation = 'GetPermissionByService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("service", service)
            .query(`
                SELECT
                    id,
                    code,
                    description,
                    is_active AS isActive,
                    service,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    permissions
                WHERE
                    service = @service;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const permission = new Permission({
                id: row.id,
                code: row.code,
                description: row.description,
                isActive: row.isActive == 1 ? true : false,
                service: row.service,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt ?? null
            });

            end({ operation, success: 'true' });

            return permission;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a permission by service',
                { service, operation, error }
            );

            throw error;
        }
    }

    async save(permission: Permission): Promise<Permission> {
        const operation = 'CreatePermission';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("code", permission.code)
            .input("description", permission.description)
            .input("is_active", permission.isActive ? 1 : 0)
            .input("service", permission.service)
            .input("created_at", permission.createdAt)
            .input("updated_at", permission.updatedAt)
            .query(`
                INSERT INTO
                    permissions (
                        code,
                        description,
                        is_active,
                        service,
                        created_at,
                        updated_at
                    )
                OUTPUT INSERTED.id
                VALUES (
                    @code,
                    @description,
                    @is_active,
                    @service,
                    @created_at,
                    @updated_at
                );
            `);

            const insertedId = result.recordset[0].id;
            const record = await this.getById(insertedId) as Permission;
            end({ operation, success: 'true' });

            return record;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error creating a permission',
                { operation, error }
            );

            throw error;
        }
    }

    async update(id: number, permission: Partial<Permission>): Promise<Permission> {
        const operation = 'UpdatePermission';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.pool.request()
                .input("id", id)
                .input("code", permission.code)
                .input("description", permission.description)
                .input("is_active", permission.isActive ? 1 : 0)
                .input("service", permission.service)
                .input("created_at", permission.createdAt)
                .input("updated_at", permission.updatedAt)
                .query(`
                    UPDATE
                        permissions
                    SET
                        code = @code,
                        description = @description,
                        is_active = @is_active,
                        service = @service,
                        created_at = @created_at,
                        updated_at = @updated_at
                    WHERE id = @id;
                `);

            const record = await this.getById(id) as Permission;
            end({ operation, success: 'true' });

            return record;

        } catch (error: any) {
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
            const request = this.pool.request()
            .input("id", id);

            await request.query(`
                DELETE FROM
                    permissions
                WHERE
                    id = @id;
            `);
        
            end({ operation, success: 'true' });
            return true;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a permission',
                { operation, error }
            );

            throw error;
        }
    }
}