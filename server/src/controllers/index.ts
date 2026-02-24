import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export class DashboardController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const dashboards = await prisma.dashboard.findMany({
        where: { organizationId },
        include: { createdBy: { select: { id: true, firstName: true, lastName: true, email: true } } },
        orderBy: { createdAt: 'desc' },
      });
      res.json(dashboards);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId, organizationId } = req.user!;
      const { name, description, config } = req.body;
      const dashboard = await prisma.dashboard.create({
        data: { name, description, config, organizationId, createdById: userId },
      });
      res.status(201).json(dashboard);
    } catch (error) {
      next(error);
    }
  }

  async get(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const dashboard = await prisma.dashboard.findUnique({ where: { id } });
      if (!dashboard) return res.status(404).json({ error: 'Not found' });
      res.json(dashboard);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const dashboard = await prisma.dashboard.update({
        where: { id },
        data: req.body,
      });
      res.json(dashboard);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await prisma.dashboard.delete({ where: { id } });
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async share(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { v4: uuidv4 } = await import('uuid');
      const shareToken = uuidv4();
      const dashboard = await prisma.dashboard.update({
        where: { id },
        data: { isPublic: true, shareToken },
      });
      res.json({ shareUrl: `${process.env.FRONTEND_URL}/shared/${shareToken}` });
    } catch (error) {
      next(error);
    }
  }
}

export class ReportController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const reports = await prisma.report.findMany({ where: { organizationId } });
      res.json(reports);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId, organizationId } = req.user!;
      const report = await prisma.report.create({
        data: { ...req.body, organizationId, createdById: userId },
      });
      res.status(201).json(report);
    } catch (error) {
      next(error);
    }
  }

  async get(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const report = await prisma.report.findUnique({ where: { id: req.params.id } });
      res.json(report);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const report = await prisma.report.update({
        where: { id: req.params.id },
        data: req.body,
      });
      res.json(report);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.report.delete({ where: { id: req.params.id } });
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async export(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      res.json({ message: 'Export feature - PDF/Excel generation here' });
    } catch (error) {
      next(error);
    }
  }
}

export class UserController {
  async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
        include: { organization: true },
      });
      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await prisma.user.update({
        where: { id: req.user!.userId },
        data: req.body,
      });
      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const users = await prisma.user.findMany({
        where: { organizationId: req.user!.organizationId },
      });
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async invite(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      res.json({ message: 'User invitation sent' });
    } catch (error) {
      next(error);
    }
  }
}

export class OrganizationController {
  async get(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const org = await prisma.organization.findUnique({
        where: { id: req.user!.organizationId },
        include: { subscription: true },
      });
      res.json(org);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const org = await prisma.organization.update({
        where: { id: req.user!.organizationId },
        data: req.body,
      });
      res.json(org);
    } catch (error) {
      next(error);
    }
  }

  async listMembers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const users = await prisma.user.findMany({
        where: { organizationId: req.user!.organizationId },
      });
      res.json(users);
    } catch (error) {
      next(error);
    }
  }
}

export class ApiKeyController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const keys = await prisma.apiKey.findMany({
        where: { organizationId: req.user!.organizationId },
      });
      res.json(keys);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { v4: uuidv4 } = await import('uuid');
      const key = 'dm_' + Buffer.from(uuidv4()).toString('base64').substring(0, 32);
      const apiKey = await prisma.apiKey.create({
        data: {
          ...req.body,
          key,
          organizationId: req.user!.organizationId,
          createdById: req.user!.userId,
        },
      });
      res.status(201).json(apiKey);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.apiKey.delete({ where: { id: req.params.id } });
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export class WebhookController {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const webhooks = await prisma.webhook.findMany({
        where: { organizationId: req.user!.organizationId },
      });
      res.json(webhooks);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { v4: uuidv4 } = await import('uuid');
      const webhook = await prisma.webhook.create({
        data: {
          ...req.body,
          secret: uuidv4(),
          organizationId: req.user!.organizationId,
        },
      });
      res.status(201).json(webhook);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const webhook = await prisma.webhook.update({
        where: { id: req.params.id },
        data: req.body,
      });
      res.json(webhook);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.webhook.delete({ where: { id: req.params.id } });
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export class StripeController {
  async createCheckoutSession(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      res.json({ url: 'https://checkout.stripe.com/...' });
    } catch (error) {
      next(error);
    }
  }

  async createPortalSession(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      res.json({ url: 'https://billing.stripe.com/...' });
    } catch (error) {
      next(error);
    }
  }

  async webhook(req: Request, res: Response, next: NextFunction) {
    try {
      res.json({ received: true });
    } catch (error) {
      next(error);
    }
  }
}
