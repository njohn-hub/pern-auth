import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 24 * 60 * 60 * 1000 // 24 hours in milliseconds
}

const generateToken = id => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '24h'
  })
}

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const userExists = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    )

    if (userExists.rows.length > 0) {
      return res.status(400).json({
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, hashedPassword]
    )

    const token = generateToken(newUser.rows[0].id)

    res.cookie('token', token, cookieOptions)

    return res.status(201).json({
      user: newUser.rows[0]
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Internal Server Error'
    })
  }
})

// login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [
      email
    ])

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid credentials'
      })
    }

    const user = result.rows[0]

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid credentials'
      })
    }

    const token = generateToken(user.id)

    res.cookie('token', token, cookieOptions)

    return res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Internal Server Error'
    })
  }
})

// get user
router.get('/me', protect, async (req, res) => {
  res.json(req.user)

  // return info of the logged in user
})

// logout user
router.post('/logout', (req, res) => {
  res.cookie('token', '', { ...cookieOptions, maxAge: 1 })
  res.json({ message: 'Logged out successfully' })
})

export default router
