import express from 'express'
import { config } from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'

// routes
import authRoute from './routes/authRoute.js'

config()

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  })
)
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

app.use('/api/v1/auth', authRoute)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`app running on port: ${PORT}`)
})
