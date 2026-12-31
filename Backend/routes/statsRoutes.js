import { Router } from 'express'
import { getUserStats, getPerformanceOverview } from '../controllers/statsController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/me', requireAuth, getUserStats)
router.get('/performance-overview', requireAuth, getPerformanceOverview)
router.get('/', requireAuth, getUserStats)

export default router
