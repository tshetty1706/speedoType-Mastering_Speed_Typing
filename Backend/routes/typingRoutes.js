import { Router } from 'express'
import {
  saveTypingResult,
  getTypingHistory,
  getRecentResults,
  getAggregatedStats,
} from '../controllers/typingController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)

router.post('/', saveTypingResult)
router.get('/', getTypingHistory)
router.get('/stats', getAggregatedStats)
router.get('/recent', getRecentResults)

export default router
