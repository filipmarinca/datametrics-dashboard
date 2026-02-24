import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const userController = new UserController();

router.get('/me', authenticate, userController.me);
router.put('/me', authenticate, userController.update);
router.get('/', authenticate, userController.list);
router.post('/invite', authenticate, userController.invite);

export default router;
