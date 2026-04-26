FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable
RUN corepack prepare pnpm@latest --activate
RUN npm config set registry https://registry.npmmirror.com

COPY frontend/.npmrc frontend/package.json frontend/pnpm-lock.yaml /app/frontend/

WORKDIR /app/frontend

RUN pnpm install --frozen-lockfile

COPY ./frontend /app/frontend

FROM base AS dev

EXPOSE 5173
CMD ["sh", "-c", "sleep infinity"]

FROM base AS build-stage

#ARG：Docker 构建时传进来的参数
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN pnpm build


FROM nginx:stable-alpine AS production-stage

COPY --from=build-stage /app/frontend/dist /usr/share/nginx/html
COPY ./frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
