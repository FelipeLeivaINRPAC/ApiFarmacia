import bcrypt from 'bcrypt';
import type { IBcryptRepository } from "../../domain/repositories/IBcryptRepository.js";
import { Config } from '../../config/Config.js';

export class Bcrypt implements IBcryptRepository {
    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, Config.bcrypt.salt);
    }

    async compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}