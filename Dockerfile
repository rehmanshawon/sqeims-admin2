# Step 1: Build the React app
FROM node:18 AS build-stage

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json files
COPY package*.json ./
COPY tsconfig*.json ./

# Install dependencies using npm install
RUN npm install --legacy-peer-deps

# Copy the rest of the application code to the container
COPY . .

# Build application (produces dist/ folder)
RUN npm run build

# Step 2: Serve the React app with NGINX
FROM nginx:alpine

# Create the necessary directories
#RUN mkdir -p /usr/share/nginx/html

# Copy the build output to the NGINX html directory

COPY --from=build-stage /app/dist/ /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/nginx.conf /etc/nginx/nginx.conf

# Expose port 8000
EXPOSE 8000
EXPOSE 8081
EXPOSE 443

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]