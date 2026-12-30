import { Router } from 'express'
import { getSettings, updateSettings } from '../controllers/userController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)

router.get('/settings', getSettings)
router.patch('/settings', updateSettings)

export default router
