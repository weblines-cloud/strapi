import type { Core } from '@strapi/strapi';
import { defineApp } from '@strapi/strapi';

/** Public (no token) read access to published articles: GET /api/articles. */
const PUBLIC_ACTIONS = ['api::article.article.find', 'api::article.article.findOne'];

export default defineApp({
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    if (!role) return;
    for (const action of PUBLIC_ACTIONS) {
      const exists = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: role.id } });
      if (!exists) {
        await strapi.db.query('plugin::users-permissions.permission').create({ data: { action, role: role.id } });
      }
    }
  },
});
