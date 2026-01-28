import type { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { messages } from '../../config/validationMessages.js';
import { Config } from '../../config/Config.js';
import { actionLogger, Logger } from '../../domain/services/logger.js';

export const AuthMiddleware = () =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      let apiKey:string = '';
      const authHeader = req.headers.authorization;
      const authApiKey = req.headers['x-api-key'] as string;

      if (authHeader && authHeader?.startsWith('Bearer ')) {
        apiKey = authHeader.replace('Bearer ', '');
      
      } else if (authApiKey) {
        apiKey = authApiKey;
      }

      if (apiKey === '') {
        return res.status(401).json({
          success: false,
          message: messages.response.errors.auth.unauthorized
        });
      }

      const authResponse = await axios.post(
        `${Config.external_services.api_authentication.url}/keys/validate`,
        { },
        {
          headers: {
            'x-api-key': apiKey
          },
          timeout: 5000
        }
      );

      if (authResponse.status != 200 || !authResponse.data.success) {
        return res.status(401).json({
          success: false,
          message: messages.response.errors.auth.unauthorized
        });
      }

      return next();

    } catch (error: any) {
      if (axios.isAxiosError(error) && error.response) {
        return res.status(error.response.status).json({
          success: false,
          message: error.response.data?.message
            ?? messages.response.errors.auth.unauthorized
        });
      }

      Logger.create({
        action: actionLogger.error,
        message: error.message
      })

      return res.status(500).json({
        success: false,
        message: messages.response.errors.server.unknown
      });
    }
};