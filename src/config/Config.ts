import type IConfig from './interfaces/IConfig.js';

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const ENVIRONMENT = (process.env.ENVIRONMENT ?? '').toUpperCase();

let ENV: 'DEV' | 'QA' | 'PROD';

switch (ENVIRONMENT) {
  case 'DEV': ENV = 'DEV'; break;
  case 'QA': ENV = 'QA'; break;
  case 'PRODUCTION': ENV = 'PROD'; break;
  default: throw new Error(`Invalid ENVIRONMENT value: ${ENVIRONMENT}. Must be DEV, QA, or PRODUCTION`);
}

const requireSqlServer = ENV === 'QA' || ENV === 'PROD';

export const Config: IConfig = {
  aes: {
    algorithm: process.env['AES_ALGORITHM'] ?? 'aes-256-cbc',
    key: requireEnv('AES_KEY'),
    iv: requireEnv('AES_IV'),
  },
  bcrypt: {
    salt: Number(process.env['BCRYPT_SALT'] ?? 10)
  },
  graylog: {
    host: process.env['GRAYLOG_HOST'] ?? 'localhost',
    port: Number(process.env['GRAYLOG_PORT'] ?? 12201)
  },
  jwt: {
    publicKey: process.env['PUBLIC_KEY_JWT'] ?? '',
    privateKey: process.env['PRIVATE_KEY_JWT'] ?? '',
  },
  setup: {
    api_base_url: process.env['API_BASE_URL'] ?? 'http://localhost',
    cors_allowed_origins: (process.env['CORS_ALLOWED_ORIGINS'] || '').split(';').map(o => o.trim()).filter(Boolean),
    environment: ENV,
    lang: (process.env['LANGUAGE'] ?? 'ES').toUpperCase(),
    port: Number(process.env['PORT'] ?? 3000)
  },
  sql_server: requireSqlServer ? {
        server:   process.env['SQL_SERVER_URL']   ?? '',
        database: process.env['SQL_SERVER_DB']    ?? '',
        user:     process.env['SQL_SERVER_USER']  ?? '',
        password: process.env['SQL_SERVER_PWD']   ?? ''
    } : null
};