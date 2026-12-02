
# Stage 1: Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# Stage 2: Install backend dependencies
FROM node:22-alpine AS backend-deps

WORKDIR /app/backend

COPY backend/package*.json ./

RUN npm ci --omit=dev


# Stage 3: Final production image
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5008

COPY --from=backend-deps /app/backend/node_modules ./backend/node_modules

COPY backend ./backend

COPY --from=frontend-build /app/dist ./dist

EXPOSE 5008

CMD ["node", "backend/index.js"]
