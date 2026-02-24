import { Router } from 'express';
import { OrganizationController } from '../controllers/organization.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const organizationController = new OrganizationController();

router.get('/', authenticate, organizationController.get);
router.put('/', authenticate, organizationController.update);
router.get('/members', authenticate, organizationController.listMembers);

export default router;
