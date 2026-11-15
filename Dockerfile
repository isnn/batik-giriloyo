ARG NODE_VERSION=22
# slim (glibc), not alpine: lockfiles made on glibc hosts lack musl native bindings.
FROM node:${NODE_VERSION}-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Public origin written into robots.txt and sitemap.xml (passed from SITE_DOMAIN in .env).
ARG SITE_URL
RUN npm run build

# Serve: static files only, non-root nginx on 8080.
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
