import bcrypt from 'bcrypt';
import { Config } from '../../config/Config.js';

export interface PasswordHasher {
    hash(password: string): Promise<string>;
    compare(password: string, hash: string): Promise<boolean>;
}

export class Bcrypt implements PasswordHasher {
    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, Config.bcrypt.salt);
    }

    async compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}