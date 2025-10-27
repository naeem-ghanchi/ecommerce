# === Stage 1: Build Stage ===
FROM node:20-alpine AS build
WORKDIR /app

# Copy and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build the TypeScript app
RUN npm run build


# === Stage 2: Production Stage ===
FROM node:20-alpine AS production
WORKDIR /app

# Copy built files and dependencies from "build" stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/package*.json ./
COPY --from=build /app/start.sh ./start.sh

ENV NODE_ENV=production
ENV PORT=4000

EXPOSE 4000

# Run the startup script (migrate + seed + start app)
CMD ["./start.sh"]
