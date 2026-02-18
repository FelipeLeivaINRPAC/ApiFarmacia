import pino from 'pino';
import { Config } from '../config/Config.js';

const isProd = Config.setup.environment === 'PROD';

export const logger = pino({
  level: isProd ? 'info' : 'debug',

  ...(isProd && {
    transport: {
      target: 'pino-gelf',
      options: {
        graylogHost: Config.graylog.host,
        graylogPort: Config.graylog.port,
        protocol: 'udp',
        facility: 'authentication-service',
        additional: {
          service: 'authentication-service',
          environment: 'production',
        },
      },
    },
  }),

  ...(!isProd && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'yyyy-mm-dd HH:MM:ss',
        ignore: 'pid,hostname',
      },
    },
  }),
});
