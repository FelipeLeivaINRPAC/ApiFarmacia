import client from 'prom-client';
import { Router } from 'express';

const router = Router();
client.collectDefaultMetrics();

export const apiResponseTimeHistogram = new client.Histogram({
    name: 'api_authentication_response_time_duration_seconds',
    help: 'API Authentication response time in seconds',
    labelNames: ['method', 'route', 'status_code']
});

export const databaseResponseTimeHistogram = new client.Histogram({
    name: 'database_response_time_duration_seconds',
    help: 'Database response time in seconds',
    labelNames: ['operation', 'success']
});

router.get('/metrics', async (_, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

export { router as metricsRoutes };