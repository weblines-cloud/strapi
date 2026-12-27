# 1) Install everything, build the admin panel and the TypeScript, then drop dev packages.
FROM node:22-alpine AS build
# better-sqlite3 downloads a prebuilt binary; if that fails it compiles, which needs these.
RUN apk add --no-cache python3 make g++
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV NODE_ENV=production STRAPI_TELEMETRY_DISABLED=true
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

# 2) Runtime: only the built app and production packages.
FROM node:22-alpine
WORKDIR /app
# COPY --chown sets the owner of the copied files, not of /app itself. Strapi
# creates .tmp (SQLite) and public/uploads at runtime, so /app must be writable.
RUN chown node:node /app
ENV NODE_ENV=production PORT=3000 \
    STRAPI_TELEMETRY_DISABLED=true STRAPI_DISABLE_UPDATE_NOTIFICATION=true
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 3000
# Health check path: /_health (204, no body)
CMD ["sh", "docker/start.sh"]
