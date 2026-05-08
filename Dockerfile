# Stage 1: Build Frontend
FROM node:18-slim AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Final Image
FROM node:18-slim
WORKDIR /app

# Copy root package.json and install concurrently (though not strictly needed for prod, good for consistency)
COPY package*.json ./
RUN npm install --only=production

# Copy backend
COPY backend/package*.json ./backend/
RUN cd backend && npm install --only=production
COPY backend/ ./backend/

# Copy built frontend from Stage 1
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

# Expose port (Cloud Run uses PORT env var)
ENV PORT=8080
ENV NODE_ENV=production

# Start command
CMD ["node", "backend/src/server.js"]
