# Stage 1: build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN rm -f package-lock.json && npm install
COPY . .
RUN npm run build

# Stage 2: production image with Nginx
FROM nginx:alpine AS runner

# Create non-root user for nginx
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set ownership
RUN chown -R appuser:appgroup /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]