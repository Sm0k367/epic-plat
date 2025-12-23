import express from 'express'
import 'express-async-errors'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoSanitize from 'express-mongo-sanitize'
import hpp from 'hpp'
import compression from 'compression'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import path from 'path'
import { fileURLToPath } from 'url'

// Load environment variables
dotenv.config()

// Get __dirname for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Import database connection
import { connectDB } from './config/database.js'
import { initializeRedis } from './config/redis.js'

// Import routes
import authRoutes from './routes/auth.js'
import chatRoutes from './routes/chat.js'
import generationRoutes from './routes/generation.js'
import productRoutes from './routes/products.js'
import userRoutes from './routes/users.js'

// Import middleware
import { errorHandler } from './middleware/errorHandler.js'
import { requestLogger } from './middleware/logger.js'

// Initialize Express app
const app = express()
const server = createServer(app)

// Initialize Socket.IO
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'],
    credentials: true,
  },
})

// ============================================
// MIDDLEWARE
// ============================================

// Security middleware
app.use(helmet())
app.use(mongoSanitize())
app.use(hpp())

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'],
    credentials: true,
  })
)

// Body parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Compression
app.use(compression())

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined'))
}

// Request logger
app.use(requestLogger)

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Too many requests from this IP, please try again later.',
})

app.use('/api/', limiter)

// ============================================
// ROUTES
// ============================================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/generate', generationRoutes)
app.use('/api/products', productRoutes)
app.use('/api/user', userRoutes)

// API documentation
app.get('/api/docs', (req, res) => {
  res.json({
    message: 'Epic Tech AI Platform API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      chat: '/api/chat',
      generation: '/api/generate',
      products: '/api/products',
      user: '/api/user',
    },
  })
})

// ============================================
// SOCKET.IO EVENTS
// ============================================

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`)

  // Chat events
  socket.on('chat:message', (data) => {
    io.emit('chat:message', {
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  // Generation events
  socket.on('generation:start', (data) => {
    io.emit('generation:start', {
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  socket.on('generation:complete', (data) => {
    io.emit('generation:complete', {
      ...data,
      timestamp: new Date().toISOString(),
    })
  })

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`)
  })
})

// ============================================
// ERROR HANDLING
// ============================================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  })
})

// Global error handler
app.use(errorHandler)

// ============================================
// SERVER STARTUP
// ============================================

const PORT = process.env.PORT || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB()
    console.log('✅ MongoDB connected')

    // Initialize Redis
    await initializeRedis()
    console.log('✅ Redis connected')

    // Start server
    server.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 Epic Tech AI Platform Server                         ║
║                                                            ║
║   Environment: ${NODE_ENV.padEnd(40)}║
║   Port: ${PORT.toString().padEnd(50)}║
║   URL: http://localhost:${PORT}${' '.repeat(40 - PORT.toString().length)}║
║                                                            ║
║   API Docs: http://localhost:${PORT}/api/docs${' '.repeat(30 - PORT.toString().length)}║
║   Health: http://localhost:${PORT}/health${' '.repeat(32 - PORT.toString().length)}║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
      `)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err)
  process.exit(1)
})

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err)
  process.exit(1)
})

// Start the server
startServer()

export { app, server, io }
