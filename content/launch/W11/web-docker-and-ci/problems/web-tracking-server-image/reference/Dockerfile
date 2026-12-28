FROM node:22.12-slim
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 4100
CMD ["node", "server.js"]
