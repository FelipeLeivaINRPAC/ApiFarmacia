import type IConfig from './interfaces/IConfig.js';

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const ENVIRONMENT = (process.env.ENVIRONMENT ?? 'DEV').toUpperCase();

let ENV: 'DEV' | 'QA' | 'PROD';

switch (ENVIRONMENT) {
  case 'DEV': ENV = 'DEV'; break;
  case 'QA': ENV = 'QA'; break;
  case 'PRODUCTION': ENV = 'PROD'; break;
  default: throw new Error(`Invalid ENVIRONMENT value: ${ENVIRONMENT}. Must be DEV, QA, or PRODUCTION`);
}

export const Config: IConfig = {
  aes: {
    algorithm: process.env['AES_ALGORITHM'] ?? 'aes-256-cbc',
    key: requireEnv('AES_KEY'),
    iv: requireEnv('AES_IV'),
  },
  bcrypt: {
    salt: Number(process.env['BCRYPT_SALT'] ?? 10)
  },
  database: {
    engine: requireEnv('DB_ENGINE'),
    mysql: {
      host: process.env['DB_HOST'] ?? 'localhost',
      database: process.env['DB_NAME'] ?? 'myDatabase',
      password: process.env['DB_PASSWORD'] ?? '',
      port: Number(process.env['DB_PORT'] ?? 3306),
      user: process.env['DB_USER'] ?? 'root'
    }
  },
  graylog: {
    host: process.env['GRAYLOG_HOST'] ?? 'localhost',
    port: Number(process.env['GRAYLOG_PORT'] ?? 12201)
  },
  jwt: {
    publicKey: process.env['PUBLIC_KEY_JWT'] ?? '',
  },
  setup: {
    api_base_url: process.env['API_BASE_URL'] ?? 'http://localhost',
    cors_allowed_origins: (process.env['CORS_ALLOWED_ORIGINS'] || '').split(';').map(o => o.trim()).filter(Boolean),
    environment: ENV,
    port: Number(process.env['PORT'] ?? 3000),
    lang: (process.env['LANGUAGE'] ?? 'ES').toUpperCase(),
  },
};