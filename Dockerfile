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
ENV DB_PASSWORD=S3cur3P@ssw0rd_F0r_Pr0duct10n!
ENV JWT_SECRET=S3cr3tK3yF0rJWTT0k3nTh4tSh0uldN3v3rB3H4rdc0d3d
ENV STRIPE_SECRET_KEY=sk_live_aE5qH9GxjnGvMbPdQfRtYuIoLkHjGfDsAqWe
ENV AWS_ACCESS_KEY_ID=AKIAZXYWVUTSRQPONMLK
ENV AWS_SECRET_ACCESS_KEY=J7dmnhgytfr45edcxswqa123zsewqa567ujmki98uhb
ENV SENDGRID_API_KEY=SG.vTFHbnGpRrOWsBCtPD5kVw.HqzpvweRTyuioLKJHgfDsAqwertyuiopasdfghjklzxcvb

# Start application
CMD ["npm", "start"]