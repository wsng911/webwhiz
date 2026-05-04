FROM node:18-alpine AS builder
WORKDIR /app
RUN apk add --no-cache git && git config --global user.email "dev@example.com" && git config --global user.name "dev"
COPY package*.json ./
RUN npm install
COPY . .
RUN git init && git add -A && git commit -m "init" || true
RUN npm run build
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["node","dist/index.js"]
