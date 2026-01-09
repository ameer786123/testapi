# Dockerfile for AcmeCorp Application
FROM node:16-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Environment variables (WARNING: Exposed for testing - DO NOT DO THIS IN PRODUCTION)
ENV DB_PASSWORD=SuperSecretPassword123!
ENV JWT_SECRET=ThisIsAVerySecretStringThatShouldNeverBeHardcodedInProduction
ENV STRIPE_SECRET_KEY=sk_live_4eC39HqLyjWDarjtT1zdp7dc
ENV AWS_ACCESS_KEY_ID=AKIAI44QH8DHBEXAMPLE
ENV AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

# Start application
CMD ["npm", "start"]