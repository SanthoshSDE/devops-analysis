FROM node:22 AS builder

WORKDIR /build-app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM node:22-alpine

ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}
ENV PORT=5000

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /build-app/dist ./dist

RUN addgroup -S app
RUN adduser -S app -G app
RUN chown -R app:app /usr/src/app

USER app

EXPOSE 5000

CMD ["npm","start"]