# Imagem de produção do Menu Mobile (frontend estático + API Express)
FROM node:20-alpine

WORKDIR /app

# Instala apenas as dependências de produção primeiro, para aproveitar o
# cache de camadas do Docker entre builds.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Copia o restante do código-fonte (API + frontend estático)
COPY server.js ./
COPY src ./src
COPY public ./public

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "server.js"]
