import { Router } from 'express'
import {
  redirectToGoogle,
  handleGoogleCallback,
  getMe,
  logout,
} from '../controllers/authController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/google', redirectToGoogle)
router.get('/google/callback', handleGoogleCallback)
router.post('/logout', logout)
router.get('/me', requireAuth, getMe)

export default router
