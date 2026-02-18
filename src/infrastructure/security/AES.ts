import crypto from 'crypto';
import { Config } from '../../config/Config.js';
import { HttpError } from '../utils/httpError.js';
import { messages } from '../../config/validationMessages.js';

export default class AES {
  static encrypt(text: string | number): string {
    const cipher = crypto.createCipheriv(
      Config.aes.algorithm,
      Buffer.from(Config.aes.key.trim(), "base64"),
      Buffer.from(Config.aes.iv.trim(), "base64")
    );

    return cipher.update(String(text), "utf8", "hex") + cipher.final("hex");
  }

  static decrypt(encrypted: string): string {
    try {
      const decipher = crypto.createDecipheriv(
        Config.aes.algorithm,
        Buffer.from(Config.aes.key.trim(), "base64"),
        Buffer.from(Config.aes.iv.trim(), "base64")
      );
  
      return decipher.update(encrypted, "hex", "utf8") + decipher.final("utf8");
      
    } catch (error) {
      console.log(error);
      throw new HttpError(messages.response.errors.aes.wrong_decoded, 500); 
    }
  }
}