import type { Request, Response, NextFunction } from 'express';
import { apiResponseTimeHistogram } from '../routes/metrics.routes.js';

export function responseTimeMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const end = apiResponseTimeHistogram.startTimer();

  res.on('finish', () => {
    end({
      method: req.method,
      route: req.route?.path || req.path,
      status_code: res.statusCode,
    });
  });

  next();
}