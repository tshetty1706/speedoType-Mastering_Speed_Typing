import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/authRoutes.js'
import statsRoutes from './routes/statsRoutes.js'
import tracksRoutes from './routes/tracksRoutes.js'
import typingRoutes from './routes/typingRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'SpeedoType API' })
})

app.use('/api/auth', authRoutes)
app.use('/api/stats', statsRoutes)
app.use('/api/tracks', tracksRoutes)
app.use('/api/typing-results', typingRoutes)
app.use('/api/user', userRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

export default app
