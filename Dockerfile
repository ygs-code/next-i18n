FROM node:22-alpine AS builder
RUN apk add --no-cache git libc6-compat
WORKDIR /app
COPY package.json ./
RUN yarn config set registry https://registry.npmmirror.com \
    && yarn install
COPY . .
ARG SOURCEMAP_UPLOAD_URL
ARG SOURCEMAP_UPLOAD_TOKEN
ENV SOURCEMAP_UPLOAD_URL=$SOURCEMAP_UPLOAD_URL
ENV SOURCEMAP_UPLOAD_TOKEN=$SOURCEMAP_UPLOAD_TOKEN
# 避免 yarn build:prod 里再跑一次 after-build
ENV SKIP_AFTER_BUILD=1
RUN yarn build:prod
RUN node bin/after-build.js

FROM node:22-alpine
RUN apk add --no-cache libc6-compat
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
# 去掉浏览器能下到的客户端 map，保留 standalone 里的服务端 .map 供报错还原
RUN find .next/static -name '*.map' -delete
EXPOSE 3000
CMD ["node", "server.js"]
