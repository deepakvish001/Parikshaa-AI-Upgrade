FROM node:22.14-slim
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build
RUN rm .env

ARG SMS_KEY
ENV SMS_KEY=$SMS_KEY

EXPOSE 4300
HEALTHCHECK CMD curl -f http://localhost:4300/health || exit 1
CMD ["node", "dist/server.js"]
