FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY backend/package.json backend/package-lock.json backend/
RUN cd backend && npm ci
COPY backend backend
COPY mock mock
RUN cd backend && npm run build
WORKDIR /app/backend
ENV NODE_ENV=production
CMD ["node", "dist/main"]
