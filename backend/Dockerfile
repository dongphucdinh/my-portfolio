FROM node:20-alpine
WORKDIR /app

# Copy frontend + backend
COPY . /app
WORKDIR /app/backend
RUN npm install --omit=dev

EXPOSE 4000
CMD ["node", "server.js"]
