FROM node:22-alpine AS build
WORKDIR /app

RUN npm install -g pnpm@12.16.1

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json ./
COPY packages/web/package.json packages/web/
RUN pnpm install --frozen-lockfile --filter @portal/web

COPY packages/web packages/web
RUN pnpm --filter @portal/web build

FROM nginx:alpine
COPY packages/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/packages/web/dist /usr/share/nginx/html
EXPOSE 80
