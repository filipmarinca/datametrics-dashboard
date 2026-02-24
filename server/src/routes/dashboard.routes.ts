import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const dashboardController = new DashboardController();

router.get('/', authenticate, dashboardController.list);
router.post('/', authenticate, dashboardController.create);
router.get('/:id', authenticate, dashboardController.get);
router.put('/:id', authenticate, dashboardController.update);
router.delete('/:id', authenticate, dashboardController.delete);
router.post('/:id/share', authenticate, dashboardController.share);

export default router;
