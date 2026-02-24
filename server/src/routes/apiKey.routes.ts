import { Router } from 'express';
import { ApiKeyController } from '../controllers/apiKey.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const apiKeyController = new ApiKeyController();

router.get('/', authenticate, apiKeyController.list);
router.post('/', authenticate, apiKeyController.create);
router.delete('/:id', authenticate, apiKeyController.delete);

export default router;
