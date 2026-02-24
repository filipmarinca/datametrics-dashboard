import { Router } from 'express';
import { WebhookController } from '../controllers/webhook.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const webhookController = new WebhookController();

router.get('/', authenticate, webhookController.list);
router.post('/', authenticate, webhookController.create);
router.put('/:id', authenticate, webhookController.update);
router.delete('/:id', authenticate, webhookController.delete);

export default router;
