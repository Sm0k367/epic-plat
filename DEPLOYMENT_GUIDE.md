# 🚀 Epic Tech AI Platform - Deployment Guide

## 📋 Table of Contents

1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Frontend Deployment](#frontend-deployment)
4. [Backend Deployment](#backend-deployment)
5. [Production Setup](#production-setup)
6. [Monitoring & Maintenance](#monitoring--maintenance)

---

## 🏠 Local Development

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB 5.0+
- Redis 6.0+
- Git

### Setup Steps

#### 1. Clone Repository

```bash
git clone https://github.com/epictech/ai-platform.git
cd epic-tech-ai-platform
```

#### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

#### 3. Configure Environment

```bash
# In root directory
cp .env.example .env

# Edit .env with your settings
nano .env
```

#### 4. Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

#### 5. Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api/docs

---

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

#### 1. Prerequisites

- Docker 20.10+
- Docker Compose 2.0+

#### 2. Setup

```bash
# Clone repository
git clone https://github.com/epictech/ai-platform.git
cd epic-tech-ai-platform

# Create environment file
cp .env.example .env

# Edit environment variables
nano .env
```

#### 3. Start Services

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### 4. Access Services

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: localhost:27017
- Redis: localhost:6379

#### 5. Useful Commands

```bash
# Rebuild images
docker-compose build

# View service status
docker-compose ps

# Execute command in container
docker-compose exec backend npm run seed

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb
```

### Building Custom Docker Image

```bash
# Build image
docker build -t epic-tech-ai:latest .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://mongo:27017/epic-tech \
  -e REDIS_URL=redis://redis:6379 \
  epic-tech-ai:latest

# Push to registry
docker tag epic-tech-ai:latest your-registry/epic-tech-ai:latest
docker push your-registry/epic-tech-ai:latest
```

---

## 🌐 Frontend Deployment

### Cloudflare Pages (Recommended)

#### 1. Prepare Repository

```bash
# Ensure frontend builds successfully
cd frontend
npm run build
# Check dist/ folder is created
```

#### 2. Connect to Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Click "Create a project"
3. Connect your GitHub repository
4. Configure build settings:
   - **Framework**: Vite
   - **Build command**: `cd frontend && npm run build`
   - **Build output directory**: `frontend/dist`
   - **Root directory**: (leave empty)

#### 3. Set Environment Variables

In Cloudflare Pages dashboard:
```
VITE_API_URL=https://api.epictech.ai
VITE_SOCKET_URL=https://api.epictech.ai
```

#### 4. Deploy

- Automatic deployment on push to main branch
- Preview deployments for pull requests

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel

# Set environment variables in Vercel dashboard
```

### Netlify Deployment

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod --dir=dist
```

### AWS S3 + CloudFront

```bash
# Build frontend
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

---

## 🔧 Backend Deployment

### AWS EC2

#### 1. Launch Instance

```bash
# SSH into instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Update system
sudo yum update -y

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install MongoDB
sudo yum install -y mongodb-org

# Install Redis
sudo amazon-linux-extras install redis6 -y
```

#### 2. Deploy Application

```bash
# Clone repository
git clone https://github.com/epictech/ai-platform.git
cd epic-tech-ai-platform/backend

# Install dependencies
npm install

# Create .env file
nano .env

# Start with PM2
npm install -g pm2
pm2 start server.js --name "epic-tech-api"
pm2 save
pm2 startup
```

#### 3. Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo yum install -y nginx

# Create config
sudo nano /etc/nginx/conf.d/epic-tech.conf
```

```nginx
upstream backend {
    server localhost:5000;
}

server {
    listen 80;
    server_name api.epictech.ai;

    location / {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

#### 4. Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo yum install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d api.epictech.ai

# Auto-renew
sudo systemctl enable certbot.timer
```

### Heroku Deployment

```bash
# Install Heroku CLI
npm i -g heroku

# Login
heroku login

# Create app
heroku create epic-tech-api

# Add MongoDB
heroku addons:create mongolab:sandbox

# Add Redis
heroku addons:create heroku-redis:premium-0

# Set environment variables
heroku config:set OPENAI_API_KEY=your_key
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### DigitalOcean App Platform

```bash
# Create app.yaml
cat > app.yaml << EOF
name: epic-tech-api
services:
- name: backend
  github:
    repo: your-username/epic-tech-ai
    branch: main
  build_command: npm install
  run_command: npm start
  envs:
  - key: MONGODB_URI
    value: ${db.connection_string}
  - key: REDIS_URL
    value: ${redis.connection_string}
databases:
- name: db
  engine: MONGODB
  version: "5.0"
- name: redis
  engine: REDIS
  version: "6"
EOF

# Deploy
doctl apps create --spec app.yaml
```

---

## 🏢 Production Setup

### Environment Configuration

Create `.env.production`:

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/epic-tech
MONGODB_POOL_SIZE=10

# Cache
REDIS_URL=redis://user:pass@redis-host:6379

# Security
JWT_SECRET=your-very-secure-secret-key-min-32-chars
JWT_EXPIRE=7d
BCRYPT_ROUNDS=12

# API Keys
OPENAI_API_KEY=sk-your-key
REPLICATE_API_TOKEN=your-token
HUGGING_FACE_API_KEY=your-key

# CORS
CORS_ORIGIN=https://epictech.ai,https://www.epictech.ai

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
SENTRY_DSN=https://your-sentry-dsn

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# AWS S3
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=epic-tech-bucket

# Stripe
STRIPE_SECRET_KEY=sk_live_your-key
STRIPE_PUBLISHABLE_KEY=pk_live_your-key
```

### Database Optimization

```javascript
// Create indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.generations.createIndex({ userId: 1, createdAt: -1 })
db.generations.createIndex({ status: 1 })
db.products.createIndex({ name: "text", description: "text" })
```

### Caching Strategy

```javascript
// Cache frequently accessed data
const cacheKey = `user:${userId}:profile`
const cached = await redis.get(cacheKey)
if (cached) return JSON.parse(cached)

// Set cache with expiration
await redis.setex(cacheKey, 3600, JSON.stringify(userData))
```

### Load Balancing

```nginx
upstream backend {
    least_conn;
    server backend1.epictech.ai:5000;
    server backend2.epictech.ai:5000;
    server backend3.epictech.ai:5000;
}
```

---

## 📊 Monitoring & Maintenance

### Health Checks

```bash
# Check backend health
curl http://localhost:5000/health

# Check MongoDB
mongosh --eval "db.adminCommand('ping')"

# Check Redis
redis-cli ping
```

### Logging

```bash
# View application logs
pm2 logs epic-tech-api

# View system logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Backup Strategy

```bash
# MongoDB backup
mongodump --uri="mongodb://user:pass@host:27017/epic-tech" \
  --out=/backups/mongo-$(date +%Y%m%d)

# Redis backup
redis-cli BGSAVE

# Automated backup (cron)
0 2 * * * /usr/local/bin/backup-script.sh
```

### Performance Monitoring

```bash
# CPU & Memory
top -b -n 1 | head -20

# Disk usage
df -h

# Network
netstat -an | grep ESTABLISHED | wc -l
```

### Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up DDoS protection
- [ ] Enable database authentication
- [ ] Rotate API keys regularly
- [ ] Enable audit logging
- [ ] Setup intrusion detection
- [ ] Regular security updates

### Scaling Checklist

- [ ] Implement database replication
- [ ] Setup read replicas
- [ ] Configure caching layer
- [ ] Implement CDN
- [ ] Setup load balancing
- [ ] Auto-scaling groups
- [ ] Database sharding (if needed)
- [ ] Microservices architecture (if needed)

---

## 🆘 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>
```

**MongoDB Connection Error**
```bash
# Check MongoDB status
sudo systemctl status mongod

# Restart MongoDB
sudo systemctl restart mongod
```

**Redis Connection Error**
```bash
# Check Redis status
redis-cli ping

# Restart Redis
sudo systemctl restart redis
```

**High Memory Usage**
```bash
# Check memory
free -h

# Clear cache
redis-cli FLUSHALL

# Restart services
docker-compose restart
```

---

## 📞 Support

- **Documentation**: See README.md
- **Issues**: GitHub Issues
- **Email**: support@epictech.ai
- **Discord**: Community server

---

**Happy Deploying! 🚀**
