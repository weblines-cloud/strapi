import path from 'path';
import type { Core } from '@strapi/strapi';

/**
 * Weblines sets DATABASE_URL when you link a PostgreSQL, MySQL or MariaDB
 * database. The client is read from the URL's scheme; without DATABASE_URL
 * the app uses SQLite inside the container (recreated on every deploy).
 */
const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Database => {
  const url = env('DATABASE_URL', '');
  const pool = { min: env.int('DATABASE_POOL_MIN', 0), max: env.int('DATABASE_POOL_MAX', 5) };
  const acquireConnectionTimeout = env.int('DATABASE_CONNECTION_TIMEOUT', 60000);

  if (url) {
    const u = new URL(url);
    const scheme = u.protocol.replace(':', '');
    const client = scheme.startsWith('postgres') ? 'postgres' : scheme === 'mysql' || scheme === 'mariadb' ? 'mysql' : null;
    if (!client) throw new Error(`DATABASE_URL has an unsupported scheme "${scheme}". Use postgres:// or mysql://.`);
    return {
      connection: {
        client,
        connection: {
          host: u.hostname,
          port: Number(u.port) || (client === 'postgres' ? 5432 : 3306),
          database: decodeURIComponent(u.pathname.slice(1)),
          user: decodeURIComponent(u.username),
          password: decodeURIComponent(u.password),
          ssl: env.bool('DATABASE_SSL', false),
        },
        pool,
        acquireConnectionTimeout,
      },
    };
  }

  return {
    connection: {
      client: 'sqlite',
      connection: {
        filename: path.join(__dirname, '..', '..', env('DATABASE_FILENAME', '.tmp/data.db')),
      },
      useNullAsDefault: true,
      acquireConnectionTimeout,
    },
  };
};

export default config;
