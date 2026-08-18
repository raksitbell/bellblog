# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN corepack enable

# ---- install dependencies ----
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ---- build ----
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The Next.js public directory is optional, but the runner stage copies it so
# future static assets are included without requiring another Dockerfile change.
RUN mkdir -p public

ENV NEXT_TELEMETRY_DISABLED=1
# Build-time-only placeholders so payload.config.ts can load without a live
# database connection. Real values are provided at container runtime.
ENV DATABASE_URI=postgresql://postgres:postgres@localhost:5432/bellblog
ENV PAYLOAD_SECRET=build-time-placeholder

RUN pnpm generate:importmap
RUN pnpm generate:types
RUN pnpm build

# ---- run ----
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs \
  && mkdir -p /app/media \
  && chown nextjs:nodejs /app/media

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
VOLUME ["/app/media"]

CMD ["node", "server.js"]
