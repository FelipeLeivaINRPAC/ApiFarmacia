import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { messages } from "../../../config/validationMessages.js";
import type { InMemoryDatabase } from "../../../application/database/initInMemoryDatabase.js";
import type { IAccountRepository } from "../../../domain/repositories/IAccountRepository.js";
import type { Account } from "../../../domain/entities/account.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class AccountRepository implements IAccountRepository {
    constructor(
        private readonly db: InMemoryDatabase,
        private readonly logger: Logger
    ) {}
    
    async getAll(): Promise<Account[]> {
        const operation = 'GetAllAccounts';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const accounts = await this.db.accounts;
            end({ operation, success: 'true' });
    
            return accounts;
            
        } catch (error) {
            end({ operation, success: "false" });

            this.logger.error(
                'Database error fetching accounts records',
                { operation, error }
            );

            throw error;
        }
    }

    async getById(id: number): Promise<Account|null> {
        const operation = 'GetUserById';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const account = await this.findById(id);
            end({ operation, success: 'true' });
    
            return account;
            
        } catch (error) {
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
            const account = await this.findById(id);
            
            if (!account) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.account.not_found, 404);
            }
    
            Object.assign(data, {
                ...data,
                id: account.id,
                createdAt: account.createdAt
            });
    
            end({ operation, success: 'true' });
    
            return data;
            
        } catch (error) {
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
            const account = await this.findById(id);
    
            if (!account) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.account.not_found, 404);
            }
    
            if (hardDelete) {
                const index = this.db.accounts.findIndex(account => account.id == id);
                this.db.permissions.splice(index, 1);
    
            } else {
                account.isActive = false;
                account.isDeleted = true;
                account.updatedAt = new Date();
                account.deletedAt = new Date();
            }
    
            end({ operation, success: 'true' });
    
            return true;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a account record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async findById(id: number): Promise<Account|null> {
        return this.db.accounts.find(user => user.id == id) ?? null;
    }
}