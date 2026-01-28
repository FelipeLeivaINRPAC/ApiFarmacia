# 1️⃣ Build stage
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# 2️⃣ Runtime stage
FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY --from=builder /app/dist ./src
COPY --from=builder /app/src/infrastructure/resources/img/logo.png ./src/infrastructure/resources/img/logo.png

CMD ["node", "src/server/server.js"]