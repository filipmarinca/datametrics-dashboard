import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';
import redis from '../utils/redis';

const prisma = new PrismaClient();

export class AnalyticsController {
  async getDashboard(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const dateRange = (req.query.dateRange as string) || '30d';

      // Calculate date range
      const days = parseInt(dateRange) || 30;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Check cache
      const cacheKey = `analytics:dashboard:${organizationId}:${dateRange}`;
      const cached = await redis.get(cacheKey);
      
      if (cached) {
        return res.json(JSON.parse(cached));
      }

      // Get data points
      const [revenue, users, conversions] = await Promise.all([
        prisma.dataPoint.findMany({
          where: {
            organizationId,
            type: 'revenue',
            timestamp: { gte: startDate },
          },
          orderBy: { timestamp: 'asc' },
        }),
        prisma.dataPoint.findMany({
          where: {
            organizationId,
            type: 'user_signup',
            timestamp: { gte: startDate },
          },
          orderBy: { timestamp: 'asc' },
        }),
        prisma.dataPoint.findMany({
          where: {
            organizationId,
            type: 'conversion',
            timestamp: { gte: startDate },
          },
          orderBy: { timestamp: 'asc' },
        }),
      ]);

      // Calculate metrics
      const totalRevenue = revenue.reduce((sum, dp) => sum + dp.value, 0);
      const totalUsers = users.reduce((sum, dp) => sum + dp.value, 0);
      const avgConversion = conversions.length > 0
        ? conversions.reduce((sum, dp) => sum + dp.value, 0) / conversions.length
        : 0;

      const result = {
        summary: {
          totalRevenue,
          totalUsers,
          avgConversion: avgConversion * 100,
          mrr: totalRevenue / days * 30,
        },
        charts: {
          revenue: revenue.map(dp => ({
            date: dp.timestamp,
            value: dp.value,
          })),
          users: users.map(dp => ({
            date: dp.timestamp,
            value: dp.value,
          })),
          conversions: conversions.map(dp => ({
            date: dp.timestamp,
            value: dp.value * 100,
          })),
        },
      };

      // Cache for 5 minutes
      await redis.setex(cacheKey, 300, JSON.stringify(result));

      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getRevenue(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 90);

      const data = await prisma.dataPoint.findMany({
        where: {
          organizationId,
          type: 'revenue',
          timestamp: { gte: startDate },
        },
        orderBy: { timestamp: 'asc' },
      });

      res.json({ data });
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 90);

      const data = await prisma.dataPoint.findMany({
        where: {
          organizationId,
          type: 'user_signup',
          timestamp: { gte: startDate },
        },
        orderBy: { timestamp: 'asc' },
      });

      res.json({ data });
    } catch (error) {
      next(error);
    }
  }

  async getConversions(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 90);

      const data = await prisma.dataPoint.findMany({
        where: {
          organizationId,
          type: 'conversion',
          timestamp: { gte: startDate },
        },
        orderBy: { timestamp: 'asc' },
      });

      res.json({ data });
    } catch (error) {
      next(error);
    }
  }

  async ingest(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.user!;
      const { type, value, metadata } = req.body;

      const dataPoint = await prisma.dataPoint.create({
        data: {
          type,
          value: parseFloat(value),
          metadata,
          organizationId,
        },
      });

      // Invalidate cache
      await redis.del(`analytics:dashboard:${organizationId}:*`);

      res.status(201).json(dataPoint);
    } catch (error) {
      next(error);
    }
  }
}
