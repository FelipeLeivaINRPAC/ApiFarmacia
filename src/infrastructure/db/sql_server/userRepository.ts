import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { User } from "../../../domain/entities/user.js";
import type { ConnectionPool, IResult } from "mssql";
import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import type { Role } from "../../../domain/entities/role.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class UserRepository implements IUserRepository {
    constructor(
        private pool: ConnectionPool,
        private logger: Logger
    ) {}

    async getAll(): Promise<User[]> {
        const operation = 'GetAllUsers';
        const end = databaseResponseTimeHistogram.startTimer();
        
        try {
            const result: IResult<any> = await this.pool.request().query(`
                SELECT
                    id,
                    rut,
                    dv,
                    name,
                    first_lastname AS firstLastname,
                    second_lastname AS secondLastname,
                    email,
                    password,
                    birthdate,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    users;
            `);

            const users = result.recordset.map(row =>
                new User({
                    id: row.id,
                    rut: row.rut,
                    dv: row.dv,
                    name: row.name,
                    firstLastname: row.firstLastname,
                    secondLastname: row.secondLastname,
                    email: row.email,
                    password: row.password,
                    birthdate: row.birthdate,
                    accountId: row.accountId,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt
                })
            );

            end({ operation, success: 'true' });

            return users;

        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching users records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<User | null> {
        const operation = 'GetUserById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
            .input("id", id)
            .query(`
                SELECT
                    id,
                    rut,
                    dv,
                    name,
                    first_lastname AS firstLastname,
                    second_lastname AS secondLastname,
                    email,
                    password,
                    birthdate,
                    account_id AS accountId,
                    created_at AS createdAt,
                    updated_at AS updatedAt
                FROM
                    users
                WHERE
                    id = @id;`
            );

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            } 

            const user = new User({
                id: row.id,
                rut: row.rut,
                dv: row.dv,
                name: row.name,
                firstLastname: row.firstLastname,
                secondLastname: row.secondLastname,
                email: row.email,
                password: row.password,
                birthdate: row.birthdate,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by id',
                { id, operation, error }
            );

            throw error;
        }
    }

    async getByEmail(email: string): Promise<User | null> {
        const operation = 'GetUserByEmail';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
                .input("email", email)
                .query(`
                    SELECT
                        id,
                        rut,
                        dv,
                        name,
                        first_lastname AS firstLastname,
                        second_lastname AS secondLastname,
                        email,
                        password,
                        birthdate,
                        account_id AS accountId,
                        created_at AS createdAt,
                        updated_at AS updatedAt
                    FROM
                        users
                    WHERE
                        email = @email;`
                );

            const row = result.recordset[0];

            if (!row) {
              end({ operation, success: 'true' });
              return null;
            } 

            const user = new User({
                id: row.id,
                rut: row.rut,
                dv: row.dv,
                name: row.name,
                firstLastname: row.firstLastname,
                secondLastname: row.secondLastname,
                email: row.email,
                password: row.password,
                birthdate: row.birthdate,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by email',
                { email, operation, error }
            );

            throw error;
        }
    }

    async getByRut(rut: number): Promise<User | null> {
        const operation = 'GetUserByRut';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
                .input("rut", rut)
                .query(`
                    SELECT
                        id,
                        rut,
                        dv,
                        name,
                        first_lastname AS firstLastname,
                        second_lastname AS secondLastname,
                        email,
                        password,
                        birthdate,
                        account_id AS accountId,
                        created_at AS createdAt,
                        updated_at AS updatedAt
                    FROM
                        users
                    WHERE
                        u.rut = @rut;
                `);

            const row = result.recordset[0];

            if (!row) {
              end({ operation, success: 'true' });
              return null;
            } 

            const user = new User({
                id: row.id,
                rut: row.rut,
                dv: row.dv,
                name: row.name,
                firstLastname: row.firstLastname,
                secondLastname: row.secondLastname,
                email: row.email,
                password: row.password,
                birthdate: row.birthdate,
                accountId: row.accountId,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by rut',
                { rut, operation, error }
            );

            throw error;
        }
    }

     async getByAccountId(id: number): Promise<User | null> {
        const operation = 'GetUserByAccountId';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const result = await this.pool.request()
                .input("account_id", id)
                .query(`
                    SELECT
                        id,
                        rut,
                        dv,
                        name,
                        first_lastname AS firstLastname,
                        second_lastname AS secondLastname,
                        email,
                        password,
                        birthdate,
                        account_id,
                        created_at AS createdAt,
                        updated_at AS updatedAt
                    FROM
                        users
                    WHERE
                        account_id = @account_id;`);

            const row = result.recordset[0];

            if (!row) {
                end({ operation, success: 'true' });
                return null;
            } 

            const user = new User({
                id: row.id,
                rut: row.rut,
                dv: row.dv,
                name: row.name,
                firstLastname: row.firstLastname,
                secondLastname: row.secondLastname,
                email: row.email,
                password: row.password,
                birthdate: row.birthdate,
                accountId: row.account_id,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt
            });

            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by Account ID',
                { accountId: id, operation, error }
            );

            throw error;
        }
    }

    async save(data: User, role: Role): Promise<User> {
        const operation = 'CreateUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const accountId = await this.createAccount('user', role);

            const result = await this.pool.request()
            .input("rut", data.rut)
            .input("dv", data.dv)
            .input("name", data.name)
            .input("first_lastname", data.firstLastname)
            .input("second_lastname", data.secondLastname)
            .input("email", data.email)
            .input("password", data.password)
            .input("birthdate", data.birthdate)
            .input("account_id", accountId)
            .input("created_at", data.createdAt)
            .input("updated_at", data.updatedAt)
            .query(`
                INSERT INTO users (
                    rut,
                    dv,
                    name,
                    first_lastname,
                    second_lastname,
                    email,
                    password,
                    birthdate,
                    account_id,
                    created_at,
                    updated_at
                )
                OUTPUT INSERTED.id
                VALUES (
                    @rut,
                    @dv,
                    @name,
                    @first_lastname,
                    @second_lastname,
                    @email,
                    @password,
                    @birthdate,
                    @account_id,
                    @created_at,
                    @updated_at
                );
            `);

            const lastId = result.recordset[0].id;
            const user = await this.getById(lastId) as User;

            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error creating a user',
                { operation, error }
            );

            throw error;
        }
    }

    async update(id: number, data: User): Promise<User> {
        const operation = 'UpdateUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.pool.request()
                .input("id", id)
                .input("rut", data.rut)
                .input("dv", data.dv)
                .input("name", data.name)
                .input("first_lastname", data.firstLastname)
                .input("second_lastname", data.secondLastname)
                .input("email", data.email)
                .input("password", data.password)
                .input("birthdate", data.birthdate)
                .input("updated_at", data.updatedAt)
                .query(`
                    UPDATE users
                    SET
                        rut = @rut,
                        dv = @dv,
                        name = @name,
                        first_lastname = @first_lastname,
                        second_lastname = @second_lastname,
                        email = @email,
                        password = @password,
                        birthdate = @birthdate,
                        updated_at = @updated_at
                    WHERE id = @id;
                `);

            const user = await this.getById(id) as User;
            end({ operation, success: 'true' });

            return user;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error updating a user record',
                { id, operation, error }
            );
            
            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeleteUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.pool.request()
            .input("id", id)
            .query(`DELETE FROM users WHERE id = @id;`);

            end({ operation, success: 'true' });

            return true;

        } catch (error: any) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a user record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async createAccount(param: string = 'user', role: Role): Promise<number> {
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
                    account_type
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
                ) VALUES (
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
                'Database error associating a user with an account',
                { operation, error }
            );
            
            throw error;
        }
    }
}