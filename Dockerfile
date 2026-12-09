# Glama 需要 Dockerfile 来构建 release 并跑安全检查
# 这个 server 是轻量 stdio 代理：Node 22 + 两个生产依赖
FROM node:22-alpine

WORKDIR /app

# 只装生产依赖（package-lock 存在 → 用 npm ci 保证可复现）
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY index.js README.md LICENSE ./

# stdio 传输：不监听端口，由客户端通过 stdin/stdout 通信
ENTRYPOINT ["node", "index.js"]
