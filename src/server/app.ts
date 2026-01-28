// src/server/app.ts
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '../config/swagger.js';
import { HttpError } from '../infrastructure/utils/httpError.js';
import { messages } from '../config/validationMessages.js';
import { corsMiddleware } from '../config/cors.js';
import { buildRecordRoutes } from './routes/record.routes.js';
import { buildReservationRoutes } from './routes/reservation.routes.js';
import { AuthMiddleware } from './middleware/authMiddleware.js';
import { RenderCommonPage } from '../infrastructure/utils/renderCommonPage.js';

export async function createApp(database: any, url_documentation: string) {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  /* ---------------- PUBLIC ROUTES ---------------- */
  const recordRoutes = await buildRecordRoutes(database);
  const reservationRoutes = await buildReservationRoutes(database);

  app.get('/', (_req, res) => {
    res.status(200).send(
      RenderCommonPage({
        title: messages.response.welcome.title,
        message: messages.response.welcome.description,
        url_documentation
      })
    );
  });
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use(AuthMiddleware());
  app.use('/reservations', reservationRoutes);
  app.use('/records', recordRoutes);

  /* ---------------- 404 ---------------- */
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
  });

  /* ---------------- ERROR HANDLER ---------------- */
  app.use(
    (err: any, _req: Request, res: Response, _next: NextFunction) => {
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