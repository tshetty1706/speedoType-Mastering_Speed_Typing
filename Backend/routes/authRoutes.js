import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import {
  register,
  login,
  redirectToGoogle,
  handleGoogleCallback,
  getMe,
  logout,
} from '../controllers/authController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again later.' },
})

// Registration & Login
router.post('/register', authLimiter, register)
router.post('/login', authLimiter, login)

// Google Authentication
router.get('/google', redirectToGoogle)
router.get('/google/callback', handleGoogleCallback)

// Account Management
router.post('/logout', logout)
router.get('/me', requireAuth, getMe)

export default router
