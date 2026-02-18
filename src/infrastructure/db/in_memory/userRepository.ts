import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { messages } from "../../../config/validationMessages.js";
import { User } from "../../../domain/entities/user.js"
import type { InMemoryDatabase } from "../../../application/database/initInMemoryDatabase.js";
import type { IUserRepository } from "../../../domain/repositories/IUserRepository.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class UserRepository implements IUserRepository {
    constructor(
        private readonly db: InMemoryDatabase,
        private logger: Logger
    ) {}
    
    async getAll(): Promise<User[]> {
        const operation = 'GetAllUsers';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const users = await this.db.users;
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
            const data = await this.findById(id);
            end({ operation, success: 'true' });
    
            return data;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by ID',
                { id, operation, error }
            );

            throw error;
        }
    }

    async getByEmail(email: string): Promise<User | null> {
        const operation = 'GetUserByEmail';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const user = this.db.users.find(user => user.email === email) ?? null;
            end({ operation, success: 'true' });
    
            return user;
            
        } catch (error) {
            const operation = 'GetUserByEmail';
            const end = databaseResponseTimeHistogram.startTimer();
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
            const user = this.db.users.find(user => user.rut === rut) ?? null;
            end({ operation, success: 'true' });
    
            return user;
            
        } catch (error) {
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
            const user = this.db.users.find(user => user.accountId === id) ?? null;
            end({ operation, success: 'true' });
    
            return user;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a user by account ID',
                { id, operation, error }
            );

            throw error;
        }
    }

    async save(data: User): Promise<User> {
        const operation = 'CreateUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            await this.db.users.push(data);
            end({ operation, success: 'true' });
    
            return data;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error saving a user',
                { data, operation, error }
            );

            throw error;
        }
    }

    async update(id: number, data: User): Promise<User> {
        const operation = 'UpdateUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const user = await this.findById(id);
            
            if (!user) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.user.not_found, 404);
            }
    
            Object.assign(user, {
                ...data,
                id: user.id,
                createdAt: user.createdAt
            });
    
            end({ operation, success: 'true' });
    
            return user;
            
        } catch (error) {
            end({ operation, success: 'false' });
            
            this.logger.error(
                'Database error saving a user',
                { data, operation, error }
            );

            throw error;
        }
    }

    async delete(id: number): Promise<boolean> {
        const operation = 'DeleteUser';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const index = this.db.users.findIndex(user => user.id == id);
            this.db.users.splice(index, 1);
    
            end({ operation, success: 'true' });
    
            return true;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a user',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async findById(id: number): Promise<User|null> {
        return this.db.users.find(user => user.id == id) ?? null;
    }
}