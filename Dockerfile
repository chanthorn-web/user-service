# --- Stage 1: install ALL deps (incl dev) and generate Prisma client ---
FROM node:20-alpine AS deps
WORKDIR /app

# System deps Prisma may need on Alpine
RUN apk add --no-cache openssl

COPY package*.json ./
RUN npm ci

# Copy only Prisma schema first for better caching
COPY prisma ./prisma
RUN npx prisma generate

# --- Stage 2: runtime image (lean) ---
FROM node:20-alpine AS runner
WORKDIR /app

# Keep prisma client artifacts but prune devDeps
COPY --from=deps /app/node_modules ./node_modules
RUN npm prune --omit=dev

# Copy code
COPY src ./src
COPY prisma ./prisma
COPY scripts/entrypoint.sh ./scripts/entrypoint.sh
RUN chmod +x ./scripts/entrypoint.sh

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

CMD ["./scripts/entrypoint.sh"]


