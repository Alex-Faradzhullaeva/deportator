FROM node:22-alpine
WORKDIR /app

RUN npm install -g pnpm@12.16.1

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json ./
COPY packages/api/package.json packages/api/
RUN pnpm install --frozen-lockfile --filter @portal/api

COPY packages/api packages/api
RUN pnpm --filter @portal/api build

WORKDIR /app/packages/api
EXPOSE 3000
CMD ["sh", "-c", "node_modules/.bin/tsx node_modules/typeorm/cli.js migration:run -d src/database/data-source.ts && node dist/src/main.js"]
