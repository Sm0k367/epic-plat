# 🚀 Epic Tech AI Platform - Quick Start Guide

## ⚡ Get Started in 5 Minutes

### Option 1: Using Docker Compose (Recommended)

**Prerequisites:**
- Docker & Docker Compose installed
- Git installed

**Steps:**

1. **Clone the repository**
```bash
git clone https://github.com/epictech/ai-platform.git
cd epic-tech-ai-platform
```

2. **Create environment file**
```bash
cp .env.example .env
# Edit .env and add your API keys
```

3. **Start the platform**
```bash
docker-compose up
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api/docs

### Option 2: Manual Setup

**Prerequisites:**
- Node.js 18+
- MongoDB 5.0+
- Redis 6.0+

**Backend Setup:**

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp ../.env.example .env

# Start backend server
npm run dev
```

**Frontend Setup (in a new terminal):**

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📁 Project Structure

```
epic-tech-ai-platform/
├── frontend/          # React + Vite frontend
├── backend/           # Express.js backend
├── docker-compose.yml # Docker configuration
├── Dockerfile         # Production build
└── README.md          # Full documentation
```

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
# Backend
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/epic-tech
REDIS_URL=redis://localhost:6379

# API Keys
OPENAI_API_KEY=your_key_here
REPLICATE_API_TOKEN=your_token_here
HUGGING_FACE_API_KEY=your_key_here

# JWT
JWT_SECRET=your_secret_key_here

# Frontend
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm run test

# Backend tests
cd ../backend
npm run test

# E2E tests
npm run test:e2e
```

## 📦 Building for Production

**Frontend:**
```bash
cd frontend
npm run build
# Output: dist/
```

**Backend:**
```bash
cd backend
npm run build
```

**Docker:**
```bash
docker build -t epic-tech-ai .
docker run -p 5000:5000 epic-tech-ai
```

## 🚀 Deployment

### Cloudflare Pages (Frontend)
1. Push code to GitHub
2. Connect repository to Cloudflare Pages
3. Set build command: `cd frontend && npm run build`
4. Set publish directory: `frontend/dist`

### AWS/Heroku (Backend)
1. Create account and app
2. Set environment variables
3. Deploy using Git or Docker

## 📚 Documentation

- [Full README](./README.md)
- [API Documentation](./docs/API.md)
- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

## 🆘 Troubleshooting

**Port already in use:**
```bash
# Change port in .env
PORT=5001
```

**MongoDB connection error:**
```bash
# Ensure MongoDB is running
mongod
```

**Redis connection error:**
```bash
# Ensure Redis is running
redis-server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

- Email: support@epictech.ai
- GitHub Issues: [Report a bug](https://github.com/epictech/ai-platform/issues)
- Discord: [Join our community](https://discord.gg/epictech)

## 📄 License

MIT License - see LICENSE file for details

---

**Happy Creating! 🎨✨**
