import { Router } from 'express';
import { ReportController } from '../controllers/report.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const reportController = new ReportController();

router.get('/', authenticate, reportController.list);
router.post('/', authenticate, reportController.create);
router.get('/:id', authenticate, reportController.get);
router.put('/:id', authenticate, reportController.update);
router.delete('/:id', authenticate, reportController.delete);
router.post('/:id/export', authenticate, reportController.export);

export default router;
