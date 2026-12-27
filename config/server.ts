import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  // Weblines routes traffic to $PORT (3000 by default), not Strapi's usual 1337.
  port: env.int('PORT', 3000),
  // Public address of the app, e.g. https://cms.example.ir. Used for links
  // in emails and for the admin panel's own URL.
  url: env('PUBLIC_URL', ''),
  // The app sits behind the platform's HTTPS proxy. Without this, Koa thinks
  // every request is plain HTTP and the admin's login cookie loses its Secure flag.
  proxy: { koa: env.bool('IS_PROXIED', true) },
  app: {
    keys: env.array('APP_KEYS')!,
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
