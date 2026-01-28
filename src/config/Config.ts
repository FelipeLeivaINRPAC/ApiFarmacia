import type IConfig from './interfaces/IConfig.js';

export const Config: IConfig = {
  aes: {
    algorithm: process.env['AES_ALGORITHM'] ?? 'aes-256-cbc',
    key: process.env['AES_KEY'] ?? '',
    iv: process.env['AES_IV'] ?? ''
  },
  bcrypt: {
    salt: Number(process.env['BCRYPT_SALT'] ?? 10)
  },
  mysql: {
    host:     process.env['MYSQL_HOST'] ?? '',
    database: process.env['MYSQL_DB']   ?? '',
    user:     process.env['MYSQL_USER'] ?? '',
    password: process.env['MYSQL_PWD']  ?? ''
  },
  external_services: {
    api_authentication: {
      api_key: process.env['API_KEY_AUTHENTICATION'] ?? '',
      url: process.env['URL_API_AUTHENTICATION'] ?? ''
    }
  },
  setup: {
    api_base_url: process.env['API_BASE_URL'] ?? 'http://localhost',
    cors_allowed_origins: (process.env['CORS_ALLOWED_ORIGINS'] || '').split(';').map(o => o.trim()).filter(Boolean),
    lang: process.env['LANG']?.toLowerCase() ?? 'es',
    port: Number(process.env['PORT'] ?? 3000)
  },
};