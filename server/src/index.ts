import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import 'dotenv/config'

import { errorHandler } from './middleware/errorHandler.js'
import authRouter from './routes/auth.js'
import todosRouter from './routes/todos.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(morgan('dev'))
app.use(express.json({ limit: '10kb' }))

// Routes
app.use('/api/auth', authRouter)
app.use('/api/todos', todosRouter)

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Error handler (must be last)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`⚡ Server running on http://localhost:${PORT}`)
})

export default app
