import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { sendEmail } from '../utils/email';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, firstName, lastName, organizationName } = req.body;

      // Check if user exists
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Create organization slug
      const slug = organizationName.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + uuidv4().substring(0, 8);

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Generate email verification token
      const emailVerifyToken = uuidv4();

      // Create organization and user
      const organization = await prisma.organization.create({
        data: {
          name: organizationName,
          slug,
          users: {
            create: {
              email,
              password: hashedPassword,
              firstName,
              lastName,
              role: 'ADMIN', // First user is admin
              emailVerifyToken,
            },
          },
        },
        include: {
          users: true,
        },
      });

      const user = organization.users[0];

      // Send verification email
      await sendEmail({
        to: email,
        subject: 'Verify your DataMetrics account',
        html: `
          <h1>Welcome to DataMetrics!</h1>
          <p>Please verify your email address by clicking the link below:</p>
          <a href="${process.env.FRONTEND_URL}/verify-email?token=${emailVerifyToken}">Verify Email</a>
        `,
      });

      // Generate JWT tokens
      const accessToken = jwt.sign(
        { userId: user.id, organizationId: organization.id, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '15m' }
      );

      const refreshToken = jwt.sign(
        { userId: user.id },
        process.env.JWT_REFRESH_SECRET!,
        { expiresIn: '7d' }
      );

      logger.info(`User registered: ${email}`);

      res.status(201).json({
        message: 'Registration successful. Please verify your email.',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          organization: {
            id: organization.id,
            name: organization.name,
            slug: organization.slug,
          },
        },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await prisma.user.findUnique({
        where: { email },
        include: { organization: true },
      });

      if (!user || !user.password) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT tokens
      const accessToken = jwt.sign(
        { userId: user.id, organizationId: user.organizationId, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '15m' }
      );

      const refreshToken = jwt.sign(
        { userId: user.id },
        process.env.JWT_REFRESH_SECRET!,
        { expiresIn: '7d' }
      );

      // Log activity
      await prisma.activity.create({
        data: {
          type: 'login',
          description: 'User logged in',
          userId: user.id,
          metadata: { ip: req.ip },
        },
      });

      logger.info(`User logged in: ${email}`);

      res.json({
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          emailVerified: user.emailVerified,
          organization: {
            id: user.organization.id,
            name: user.organization.name,
            slug: user.organization.slug,
            subscriptionTier: user.organization.subscriptionTier,
          },
        },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(401).json({ error: 'Refresh token required' });
      }

      // Verify refresh token
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!) as { userId: string };

      // Get user
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user) {
        return res.status(401).json({ error: 'Invalid token' });
      }

      // Generate new access token
      const accessToken = jwt.sign(
        { userId: user.id, organizationId: user.organizationId, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '15m' }
      );

      res.json({ accessToken });
    } catch (error) {
      next(error);
    }
  }

  async verifyEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.body;

      const user = await prisma.user.findUnique({
        where: { emailVerifyToken: token },
      });

      if (!user) {
        return res.status(400).json({ error: 'Invalid or expired token' });
      }

      await prisma.user.update({
        where: { id: user.id },
        data: {
          emailVerified: true,
          emailVerifyToken: null,
        },
      });

      logger.info(`Email verified: ${user.email}`);

      res.json({ message: 'Email verified successfully' });
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { email } = req.body;

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        // Don't reveal if user exists
        return res.json({ message: 'If the email exists, a reset link has been sent' });
      }

      const resetToken = uuidv4();
      const resetExpires = new Date(Date.now() + 3600000); // 1 hour

      await prisma.user.update({
        where: { id: user.id },
        data: {
          passwordResetToken: resetToken,
          passwordResetExpires: resetExpires,
        },
      });

      await sendEmail({
        to: email,
        subject: 'Reset your DataMetrics password',
        html: `
          <h1>Password Reset Request</h1>
          <p>Click the link below to reset your password:</p>
          <a href="${process.env.FRONTEND_URL}/reset-password?token=${resetToken}">Reset Password</a>
          <p>This link expires in 1 hour.</p>
        `,
      });

      logger.info(`Password reset requested: ${email}`);

      res.json({ message: 'If the email exists, a reset link has been sent' });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { token, password } = req.body;

      const user = await prisma.user.findUnique({
        where: { passwordResetToken: token },
      });

      if (!user || !user.passwordResetExpires || user.passwordResetExpires < new Date()) {
        return res.status(400).json({ error: 'Invalid or expired token' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await prisma.user.update({
        where: { id: user.id },
        data: {
          password: hashedPassword,
          passwordResetToken: null,
          passwordResetExpires: null,
        },
      });

      logger.info(`Password reset: ${user.email}`);

      res.json({ message: 'Password reset successful' });
    } catch (error) {
      next(error);
    }
  }

  async googleAuth(req: Request, res: Response) {
    // Redirect to Google OAuth
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${process.env.BACKEND_URL}/api/auth/google/callback&response_type=code&scope=email profile`;
    res.redirect(googleAuthUrl);
  }

  async googleCallback(req: Request, res: Response, next: NextFunction) {
    try {
      // Handle Google OAuth callback
      // Implementation would exchange code for tokens and create/login user
      res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
    } catch (error) {
      next(error);
    }
  }
}
