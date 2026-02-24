import { Router } from 'express';
import { StripeController } from '../controllers/stripe.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const stripeController = new StripeController();

router.post('/create-checkout-session', authenticate, stripeController.createCheckoutSession);
router.post('/create-portal-session', authenticate, stripeController.createPortalSession);
router.post('/webhook', stripeController.webhook);

export default router;
