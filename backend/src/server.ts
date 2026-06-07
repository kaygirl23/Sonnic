import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'

// Load environment variables
dotenv.config()

const app: Express = express()
const httpServer = createServer(app)
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/projects', require('./routes/projects'))
app.use('/api/components', require('./routes/components'))
app.use('/api/integrations', require('./routes/integrations'))
app.use('/api/deployments', require('./routes/deployments'))

// WebSocket events
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })

  socket.on('editor:update', (data) => {
    socket.broadcast.emit('editor:update', data)
  })
})

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    status: err.status || 500
  })
})

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' })
})

const PORT = process.env.BACKEND_PORT || 5000
const HOST = process.env.BACKEND_HOST || 'localhost'

httpServer.listen(PORT, () => {
  console.log(`🚀 Sonnic Backend running on http://${HOST}:${PORT}`)
  console.log(`📊 WebSocket server ready`)
})

export { app, io }
