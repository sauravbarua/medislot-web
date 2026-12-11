FROM node:26.13.1-bookworm-slim AS base
RUN npm install --global pnpm@12.25.1
WORKDIR /app

FROM base AS build
ARG API_INTERNAL_URL
ARG NEXT_PUBLIC_APP_URL
ENV API_INTERNAL_URL=$API_INTERNAL_URL NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:26.13.1-bookworm-slim AS runtime
ARG API_INTERNAL_URL
ARG NEXT_PUBLIC_APP_URL
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
ENV API_INTERNAL_URL=$API_INTERNAL_URL NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
WORKDIR /app
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
EXPOSE 3000
CMD ["node", "server.js"]