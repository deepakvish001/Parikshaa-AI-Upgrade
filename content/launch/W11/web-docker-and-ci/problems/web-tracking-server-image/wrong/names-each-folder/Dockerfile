FROM node:22.12-slim
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY server.js ./
COPY routes ./routes

EXPOSE 4100
CMD ["node", "server.js"]
