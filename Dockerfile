# --- build stage ---
FROM node:22.17-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
# react-scripts@5 declares a peer dep on typescript ^3||^4, project uses 5.1.6
RUN npm ci --legacy-peer-deps

COPY . .

# CRA fails the build on eslint warnings when CI=true
ENV CI=false
RUN npm run build

# --- runtime stage ---
FROM nginx:1.27-alpine

# Hosting platforms (Render, Cloud Run, Heroku) inject their own PORT
ENV PORT=3000

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
