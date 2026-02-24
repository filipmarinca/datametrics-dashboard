import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const analyticsController = new AnalyticsController();

/**
 * @swagger
 * /api/analytics/dashboard:
 *   get:
 *     summary: Get dashboard analytics data
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: dateRange
 *         schema:
 *           type: string
 *           enum: [7d, 30d, 90d, 1y]
 *     responses:
 *       200:
 *         description: Analytics data
 */
router.get('/dashboard', authenticate, analyticsController.getDashboard);

/**
 * @swagger
 * /api/analytics/revenue:
 *   get:
 *     summary: Get revenue analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Revenue data
 */
router.get('/revenue', authenticate, analyticsController.getRevenue);

/**
 * @swagger
 * /api/analytics/users:
 *   get:
 *     summary: Get user growth analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User growth data
 */
router.get('/users', authenticate, analyticsController.getUsers);

/**
 * @swagger
 * /api/analytics/conversions:
 *   get:
 *     summary: Get conversion analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Conversion data
 */
router.get('/conversions', authenticate, analyticsController.getConversions);

/**
 * @swagger
 * /api/analytics/ingest:
 *   post:
 *     summary: Ingest analytics data point
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - value
 *             properties:
 *               type:
 *                 type: string
 *               value:
 *                 type: number
 *               metadata:
 *                 type: object
 *     responses:
 *       201:
 *         description: Data point ingested
 */
router.post('/ingest', authenticate, analyticsController.ingest);

export default router;
