FROM node:24-alpine AS build

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-workspace.yaml ./
COPY pnpm-lock.yaml* ./
RUN corepack install && pnpm install

COPY . .
RUN pnpm run build

FROM nginx:1.29-alpine

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/Presentation/browser/ /usr/share/nginx/html/

ENV PORT=80 \
    BUSINESS_URL=http://webnegocio \
    NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1

EXPOSE 80
