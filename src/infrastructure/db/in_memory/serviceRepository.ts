import { databaseResponseTimeHistogram } from "../../../server/routes/metrics.routes.js";
import { HttpError } from "../../utils/httpError.js";
import { messages } from "../../../config/validationMessages.js";
import type { InMemoryDatabase } from "../../../application/database/initInMemoryDatabase.js";
import type { IServiceRepository } from "../../../domain/repositories/IServiceRepository.js";
import type { Service } from "../../../domain/entities/service.js";
import type { Logger } from "../../../domain/logger/Logger.js";

export class ServiceRepository implements IServiceRepository {
    constructor(
        private readonly db: InMemoryDatabase,
        private logger: Logger
    ) {}

    async getAll(): Promise<Service[]> {
        const operation = 'GetAllServices';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const service = this.db.services;
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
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
            const service = await this.findById(id);
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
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
            const service = this.db.services.find(service => service.apiKeyHash === apiKey) ?? null;
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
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
            const service = this.db.services.find(service => service.accountId === accountId) ?? null;
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by Account ID',
                { accountId, operation, error }
            );

            throw error;
        }
    }

    async getByName(name: string): Promise<Service | null> {
        const operation = 'GetServiceByName';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            const service = this.db.services.find(service => service.name === name) ?? null;
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error fetching a service by name',
                { name: name, operation, error }
            );

            throw error;
        }
    }

    async save(service: Service): Promise<Service> {
        const operation = 'CreateService';
        const end = databaseResponseTimeHistogram.startTimer();

        try {
            this.db.services.push(service);
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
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
            const service = await this.findById(id);
            
            if (!service) {
                end({ operation, success: 'false' });
                throw new HttpError(messages.response.errors.service.not_found, 404);
            }
    
            Object.assign(service, {
                ...data,
                id: service.id,
                createdAt: service.createdAt
            });
    
            end({ operation, success: 'true' });
    
            return service;
            
        } catch (error) {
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
            const index = this.db.services.findIndex(service => service.id == id);
            this.db.services.splice(index, 1);
    
            end({ operation, success: 'true' });
    
            return true;
            
        } catch (error) {
            end({ operation, success: 'false' });

            this.logger.error(
                'Database error deleting a service record',
                { id, operation, error }
            );

            throw error;
        }
    }

    private async findById(id: number): Promise<Service|null> {
        return this.db.services.find(key => key.id == id) ?? null;
    }
}