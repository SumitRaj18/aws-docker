FROM node:20-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy the rest of the source
COPY . .

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Run as the non-root user that ships with the node image
USER node

CMD ["node", "index.js"]