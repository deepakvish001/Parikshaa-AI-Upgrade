FROM node:22.12-slim
WORKDIR /app

COPY . .
RUN npm ci

EXPOSE 4100
CMD ["node", "server.js"]
