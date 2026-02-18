import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { Service } from "../../../domain/entities/service.js";
import { messages } from "../../../config/validationMessages.js";
import type { ConnectionPool, IResult } from "mssql";
import type { IServiceRepository } from "../../../domain/repositories/IServiceRepository.js";
import type { Role } from "../../../domain/entities/role.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class ServiceRepository implements IServiceRepository {
    constructor(
        private pool: ConnectionPool,
        private logger: Logger
    ) {}

    async getAll(): Promise<Service[]> {
        const operation = 'GetAllServices';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result: IResult<any> = await this.pool.request()
            .query(`
                SELECT
                    id,
                    name,
                    api_key_hash,
                    expire_at AS expireAt,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    services;
            `);

            const services = result.recordset.map(row => new Service({
                id: row.id,
                name: row.name,
                apiKeyHash: row.api_key_hash,
                expireAt: row.expireAt,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            }));

            end({ operation, success: 'true' });

            return services;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching services records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<Service|null> {
        const operation = 'GetServiceById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("id", id)
            .query(`
                SELECT
                    id,
                    name,
                    api_key_hash,
                    expire_at AS expireAt,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    services
                WHERE
                    id = @id;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const service = new Service({
                id: row.id,
                name: row.name,
                apiKeyHash: row.api_key_hash,
                expireAt: row.expireAt,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by id',
                { id, operation, error }
            );

            throw error;
        }
    }

    async getByApiKey(apiKey: string): Promise<Service|null> {
        const operation = 'GetServiceByApiKey';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("api_key_hash", apiKey)
            .query(`
                SELECT
                    id,
                    name,
                    api_key_hash,
                    expire_at AS expireAt,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    services
                WHERE
                    api_key_hash = @api_key_hash;
            `);

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            }

            const service = new Service({
                id: row.id,
                name: row.name,
                apiKeyHash: row.api_key_hash,
                expireAt: row.expireAt,
                accountId: row.accountId,
                createdAt: row.created_at,
                updatedAt: row.updated_at
            });

            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by API KEY',
                { apiKey: apiKey, operation, error }
            );

            throw error;
        }
    }

    async getByAccountId(accountId: number): Promise<Service|null> {
        const operation = 'GetServiceByAccountId';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("account_id", accountId)
            .query(`
                SELECT
                    id,
                    name,
                    api_key_hash,
                    expire_at AS expireAt,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    services
                WHERE
                    account_id = @account_id;`);

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            } 

            const service = new Service({
                id: row.id,
                name: row.name,
                apiKeyHash: row.apiKeyHash,
                expireAt: row.expireAt,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by Account ID',
                { accountId, operation, error }
            );

            throw error;
        }
    }

    async getByName(name: string): Promise<Service|null> {
        const operation = 'GetServiceByName';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("name", name)
            .query(`
                SELECT
                    id,
                    name,
                    api_key_hash,
                    expire_at AS expireAt,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    services
                WHERE
                    name = @name;`);

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            } 

            const service = new Service({
                id: row.id,
                name: row.name,
                apiKeyHash: row.apiKeyHash,
                expireAt: row.expireAt,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by name',
                { name: name, operation, error }
            );

            throw error;
        }
    }

    async save(data: Service, role: Role): Promise<Service> {
        const operation = 'CreateService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const accountId = await this.createAccount('service', role);

            const result = await this.pool.request()
            .input("name", data.name)
            .input("api_key_hash", data.apiKeyHash)
            .input("expire_at", data.expireAt)
            .input("account_id", accountId)
            .input("created_at", data.createdAt)
            .input("updated_at", data.updatedAt)
            .query(`
                INSERT INTO services (
                    name,
                    api_key_hash,
                    expire_at,
                    account_id,
                    created_at,
                    updated_at
                )
                OUTPUT INSERTED.id
                VALUES (
                    @name,
                    @api_key_hash,
                    @expire_at,
                    @account_id,
                    @created_at,
                    @updated_at
                );
            `);

            const id = result.recordset[0].id;
            const service = await this.getById(id) as Service;
            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error creating a service',
                { operation, error }
            );

            throw error;
        }
    }

    async update(id: number, data: Service): Promise<Service> {
        const operation = 'UpdateService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const currentService = this.getById(id);

            if (!currentService) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.service.not_found, 404);
            }

            await this.pool.request()
            .input("id", id)
            .input("name", data.name)
            .input("api_key_hash", data.apiKeyHash)
            .input("expire_at", data.expireAt)
            .input("created_at", data.createdAt)
            .input("updated_at", data.updatedAt)
            .query(`
                UPDATE
                    services
                SET
                    name = @name,
                    api_key_hash = @api_key_hash,
                    expire_at = @expire_at,
                    account_id = @account_id,
                    created_at = @created_at,
                    updated_at = @updated_at
                WHERE
                    id = @id;
            `);

            const service = await this.getById(id) as Service;
            end({ operation, success: 'true' });

            return service;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a service record',
                { id, operation, error }
            );

            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeleteService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.pool.request()
            .input("id", id)
            .query(`DELETE FROM services WHERE id = @id;`);

            end({ operation, success: 'true' });

            return true;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a service record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async createAccount(param: string = 'service', role: Role): Promise<number> {
        const operation = 'CreateAccount';
        const end = databaseResponseTimeHistogram.startTimer();
    
        try {
            const typeAccountResult = await this.pool.request()
            .input("code", param)
            .query(`
                SELECT
                    id,
                    code
                FROM
                    account_types
                WHERE
                    code = @code;
            `);

            const typeAccount = typeAccountResult.recordset[0];

            const accountResult = await this.pool.request()
                .input("account_type_id", typeAccount.id)
                .input("is_active", 1)
                .input("is_deleted", 0)
                .input("created_at", new Date())
                .input("updated_at", null)
                .input("deleted_at", null)
                .query(`
                    INSERT INTO accounts (
                        account_type_id,
                        is_active,
                        is_deleted,
                        created_at,
                        updated_at,
                        deleted_at
                    )
                    OUTPUT INSERTED.id
                    VALUES (
                        @account_type_id,
                        @is_active,
                        @is_deleted,
                        @created_at,
                        @updated_at,
                        @deleted_at
                    );
                `);

            const accountId = accountResult.recordset[0].id;

            await this.pool.request()
                .input("account_id", accountId)
                .input("role_id", role.id)
                .query(`
                    INSERT INTO account_roles (
                        account_id,
                        role_id
                    ) VALUES (
                        @account_id,
                        @role_id
                    );
                `);

            end({ operation, success: 'true' });
    
            return accountId;
    
        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error associating a service with an account',
                { operation, error }
            );
            
            throw error;
        }
    }
}