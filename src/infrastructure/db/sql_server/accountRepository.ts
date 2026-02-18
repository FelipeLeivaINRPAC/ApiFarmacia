import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import type { ConnectionPool } from "mssql";
import type { IAccountRepository } from "../../../domain/repositories/IAccountRepository.js";
import { Account } from "../../../domain/entities/account.js";
import { Role } from "../../../domain/entities/role.js";
import { Permission } from "../../../domain/entities/permission.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class AccountRepository implements IAccountRepository {
    constructor(
        private pool: ConnectionPool,
        private logger: Logger
    ) {}

    async getAll(): Promise<Account[]> {
        const operation = "GetAllAccounts";
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request().query(`
                SELECT
                    a.id,
                    a.account_type_id AS accountTypeId,
                    at.code,
                    r.name AS roleName,
                    r.description AS roleDescription,
                    a.is_active AS isActive,
                    a.is_deleted AS isDeleted,
                    a.created_at AS createdAt,
                    a.updated_at AS updatedAt,
                    a.deleted_at AS deletedAt
                FROM
                    accounts a
                    INNER JOIN account_types at ON at.id = a.account_type_id
                    INNER JOIN account_roles AS ar ON ar.account_id = a.id
                    INNER JOIN roles AS r ON r.id = ar.role_id
                WHERE a.is_deleted = 0;
            `);

            const accounts = result.recordset.map(
                row =>
                    new Account({
                        id: row.id,
                        accountTypeId: row.accountTypeId,
                        code: row.code,
                        role: new Role({
                            name: row.roleName,
                            description: row.roleDescription,
                            permissions: []
                        }),
                        isActive: row.isActive,
                        isDeleted: row.isDeleted,
                        createdAt: row.createdAt,
                        updatedAt: row.updatedAt,
                        deletedAt: row.deletedAt
                    })
            );

            end({ operation, success: "true" });
            return accounts;

        } catch (error: any) {
            end({ operation, success: "false" });

            this.logger.error(
                'Database error fetching accounts records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<Account | null> {
        const operation = "GetAccountById";
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool
                .request()
                .input("id", id)
                .query(`
                    SELECT
                        a.id,
                        a.account_type_id AS accountTypeId,
                        at.code,
                        a.is_active AS isActive,
                        a.is_deleted AS isDeleted,
                        a.created_at AS createdAt,
                        a.updated_at AS updatedAt,
                        a.deleted_at AS deletedAt,
                        r.name AS roleName,
                        r.description AS roleDescription,
                        p.code AS codePermission,
                        p.service AS servicePermission
                    FROM accounts a
                    INNER JOIN account_types at ON at.id = a.account_type_id
                    LEFT JOIN account_roles ar ON ar.account_id = a.id
                    LEFT JOIN roles r ON r.id = ar.role_id
                    LEFT JOIN role_permissions rp ON rp.role_id = r.id
                    LEFT JOIN permissions p ON p.id = rp.permission_id
                    WHERE
                        a.id = @id
                        AND p.is_active = 1;
                `);

            const rows = result.recordset;

            if (rows.length === 0) {
                end({ operation, success: "true" });
                return null;
            }

            const permissions = [];

            for (const row of rows) {
                permissions.push(new Permission({
                    code: row.codePermission,
                    description: row.codeDescription,
                    service: row.servicePermission
                }));
            }

            const account = new Account({
                id: rows[0].id,
                accountTypeId: rows[0].accountTypeId,
                code: rows[0].code,
                role: new Role({
                    name: rows[0].roleName,
                    description: rows[0].roleDescription,
                    permissions
                }),
                isActive: rows[0].isActive,
                isDeleted: rows[0].isDeleted,
                createdAt: rows[0].createdAt,
                updatedAt: rows[0].updatedAt,
                deletedAt: rows[0].deletedAt
            });

            end({ operation, success: "true" });
            return account;

        } catch (error: any) {
            end({ operation, success: "false" });

            this.logger.error(
                'Database error fetching a account by id',
                { id, operation, error }
            );

            throw error;
        }
    }

    async update(id: number, data: Account): Promise<Account> {
        const operation = 'UpdateAccount';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.pool.request()
            .input("id", id)
            .input("is_active", data.isActive ? 1 : 0)
            .input("updated_at", data.updatedAt)
            .query(`
                UPDATE
                    accounts
                SET
                    is_active = @is_active,
                    updated_at = @updated_at
                WHERE id = @id;
            `);

            const account = await this.getById(id) as Account;
            end({ operation, success: 'true' });

            return account;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a account record',
                { id, operation, error }
            );
            
            throw error;
        }
    }

    async delete(id: number, hardDelete: boolean = false): Promise<boolean> {
        const operation = 'DeleteAccount';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            if (hardDelete) {
                await this.pool.request()
                .input("account_id", id)
                .query(`DELETE FROM account_roles WHERE account_id = @account_id;`);

                await this.pool.request()
                .input("id", id)
                .query(`DELETE FROM accounts WHERE id = @id;`);

            } else {
                await this.pool.request()
                .input("id", id)
                .query(`
                    UPDATE
                        accounts
                    SET
                        is_deleted = 1,
                        is_active = 0,
                        deleted_at = SYSDATETIME(),
                        updated_at = SYSDATETIME()
                    WHERE
                        id = @id;
                `);
            }

            end({ operation, success: 'true' });

            return true;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a account record',
                { id, operation, error }
            );

            throw error;
        }
    }
}