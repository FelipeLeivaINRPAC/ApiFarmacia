import { AuthMiddleware } from './middlewares/auth.middleware.js';
import { buildAuthRoutes } from './routes/auth.routes.js';
import { buildServiceRoutes } from './routes/service.routes.js';
import { buildPermissionRoutes } from './routes/permission.routes.js';
import { buildRoleRoutes } from './routes/role.routes.js';
import { buildUserRoutes } from './routes/user.routes.js';
import { corsMiddleware } from '../config/cors.js';
import { HttpError } from '../infrastructure/utils/httpError.js';
import { messages } from '../config/validationMessages.js';
import { RenderCommonPage } from '../infrastructure/utils/renderCommonPage.js';
import { swaggerSpec } from '../config/swagger.js';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import type { IDatabase } from './interfaces/database.js';
import type { Request, Response } from 'express';
import { responseTimeMiddleware } from './middlewares/metrics.middleware.js';
import { metricsRoutes } from './routes/metrics.routes.js';
import { buildAccountRoutes } from './routes/account.routes.js';
import { PinoLogger } from '../infrastructure/logger/PinoLogger.js';

export async function createApp(
  database: IDatabase,
  url_documentation: string,
  environment: string
) {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const logger = new PinoLogger();
  
  const { permissionRoutes, permissionRespository } = await buildPermissionRoutes(database, logger);
  const { roleRoutes, roleRepository } = await buildRoleRoutes(database, permissionRespository, logger);
  const { userRoutes, userRepository } = await buildUserRoutes(database, roleRepository, logger);
  const { serviceRoutes, serviceRepository } = await buildServiceRoutes(database, roleRepository, logger);
  const { accountRoutes, accountRepository } = await buildAccountRoutes(database, userRepository, serviceRepository, logger);
  const authRoutes = await buildAuthRoutes(accountRepository, userRepository, serviceRepository, logger);
  
  app.use(responseTimeMiddleware);
  app.use(metricsRoutes);

  app.get('/', (_req, res) => {
    res.status(200).send(
      RenderCommonPage({
        title: messages.response.welcome.title + ' - ' + environment,
        description: messages.response.welcome.description,
        url_documentation
      })
    );
  });
  app.use('/auth', authRoutes);
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use(AuthMiddleware);

  app.use('/accounts', accountRoutes);
  app.use('/users', userRoutes);
  app.use('/roles', roleRoutes);
  app.use('/permissions', permissionRoutes);
  app.use('/services', serviceRoutes);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(
    (err: any, _req: Request, res: Response) => {
      console.error(err);

      if (err instanceof HttpError) {
        return res.status(err.statusCode).json({ message: err.message });
      }

      res.status(500).json({
        message: err.message || messages.response.errors.server.unknown
      });
    }
  );

  return app;
}