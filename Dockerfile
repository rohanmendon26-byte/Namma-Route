# 1. Start from a ready-made Linux image that already has Node.js installed
FROM node:22-alpine

# 2. Work inside the /app folder in the container
WORKDIR /app

# 3. Copy only the package files first, then install dependencies
#    (Docker remembers this step, so rebuilds are fast when code changes)
COPY package*.json ./
RUN npm ci

# 4. Copy the rest of your project and build the production app
COPY . .
RUN npm run build

# 5. Settings for running the app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
EXPOSE 3000

# 6. The command that starts the app when the container runs
CMD ["npm", "start"]
