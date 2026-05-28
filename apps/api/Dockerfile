FROM oven/bun:1.1.34-alpine AS deps
WORKDIR /repo
COPY package.json bun.lockb* ./
COPY apps/api/package.json apps/api/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN bun install --frozen-lockfile || bun install

FROM oven/bun:1.1.34-alpine
WORKDIR /repo
COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/apps/api/node_modules ./apps/api/node_modules
COPY --from=deps /repo/packages/db/node_modules ./packages/db/node_modules
COPY --from=deps /repo/packages/shared/node_modules ./packages/shared/node_modules
COPY tooling ./tooling
COPY packages ./packages
COPY apps/api ./apps/api
WORKDIR /repo/apps/api
EXPOSE 3000
CMD ["bun", "run", "bun.ts"]
