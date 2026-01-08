# Use official Node.js LTS image as the base
FROM node:18-alpine

# Set working directory in the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the application code
COPY . .

# The app listens on port 3000
EXPOSE 3000

# Start the application
CMD ["node", "index.js"]
