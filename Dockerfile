FROM node:22-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY . .

ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG PORTFOLIO_EMAIL
ARG PORTFOLIO_LINKEDIN
ARG PORTFOLIO_GITHUB
ARG PORTFOLIO_RESUME
ARG PORTFOLIO_EMAIL_FORM
ENV NEXT_STANDALONE=1 NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000

COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

USER node
EXPOSE 3000
CMD ["node", "server.js"]
