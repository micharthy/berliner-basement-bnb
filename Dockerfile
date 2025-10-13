# Stage 1: Build the application
FROM oven/bun:1 as build
WORKDIR /app

# Copy configuration files
COPY package.json bun.lockb ./
COPY tsconfig.json tsconfig.node.json vite.config.ts postcss.config.js tailwind.config.ts ./

# Install dependencies
RUN bun install

# Copy source code
COPY . .

# Build the application
RUN bun run build

# Stage 2: Serve the application
FROM nginx:stable-alpine
WORKDIR /usr/share/nginx/html

# Remove default nginx public folder
RUN rm -rf ./*

# Copy built assets from build stage
COPY --from=build /app/dist .

# Copy the nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
