# DataMetrics Dashboard

A production-ready, multi-tenant SaaS analytics platform built with React, TypeScript, Node.js, PostgreSQL, and Redis.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-20-green)

## Features

### Core Analytics
- **Real-time Dashboards** - Revenue, user growth, conversion funnels, heat maps
- **Custom Report Builder** - Drag-and-drop interface for creating custom analytics
- **Data Import** - CSV/Excel file import with validation
- **Export Capabilities** - PDF and Excel export for all reports

### Multi-Tenancy & Collaboration
- **Team Workspaces** - Isolated data per organization
- **Role-Based Access Control** - Admin, Manager, User roles with granular permissions
- **Dashboard Sharing** - Share insights across teams

### Integrations
- **API Key Management** - Generate and manage API keys for external integrations
- **Webhook Support** - Real-time data push to external systems
- **Stripe Subscriptions** - Free, Pro, and Enterprise tiers

### Authentication & Security
- **JWT Authentication** - Access and refresh token flow
- **OAuth Integration** - Google authentication
- **Email Verification** - Secure account activation
- **Password Reset** - Secure password recovery flow

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast builds
- **TanStack Query** (React Query) for server state management
- **Recharts** for data visualizations
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Zustand** for client state management

### Backend
- **Node.js 20** with Express
- **TypeScript** for type safety
- **Prisma ORM** with PostgreSQL
- **Redis** for caching and session management
- **JWT** for authentication
- **Stripe API** for payment processing
- **Swagger/OpenAPI** for API documentation
- **Winston** for logging

### DevOps
- **Docker Compose** for local development
- **GitHub Actions** for CI/CD
- **PostgreSQL 15** database
- **Redis 7** for caching
- **Nginx** for reverse proxy (production)

## Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- pnpm (recommended) or npm

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/filipmarinca/datametrics-dashboard.git
cd datametrics-dashboard
```

2. **Set up environment variables**
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env` with your configuration:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/datametrics"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-refresh-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

3. **Start services with Docker Compose**
```bash
docker-compose up -d
```

This starts:
- PostgreSQL on port 5432
- Redis on port 6379
- Adminer (DB UI) on port 8080

4. **Install dependencies**
```bash
# Server
cd server
pnpm install

# Client
cd ../client
pnpm install
```

5. **Run database migrations**
```bash
cd server
pnpm prisma migrate dev
pnpm prisma db seed
```

6. **Start development servers**
```bash
# Terminal 1 - Backend (port 3001)
cd server
pnpm dev

# Terminal 2 - Frontend (port 5173)
cd client
pnpm dev
```

7. **Access the application**
- Frontend: http://localhost:5173
- API: http://localhost:3001
- API Docs: http://localhost:3001/api-docs
- Adminer: http://localhost:8080

### Demo Accounts

After seeding the database, use these accounts:

**Admin Account**
- Email: admin@datametrics.io
- Password: Admin123!

**Manager Account**
- Email: manager@datametrics.io
- Password: Manager123!

**User Account**
- Email: user@datametrics.io
- Password: User123!

## Project Structure

```
datametrics-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and helpers
│   │   ├── pages/         # Page components
│   │   ├── types/         # TypeScript types
│   │   └── App.tsx        # Root component
│   ├── package.json
│   └── vite.config.ts
├── server/                # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # Business logic
│   │   ├── routes/        # API routes
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utilities
│   ├── prisma/
│   │   ├── schema.prisma  # Database schema
│   │   └── seed.ts        # Seed data
│   └── package.json
├── docker-compose.yml     # Local dev environment
├── .github/workflows/     # CI/CD pipelines
└── postman/              # Postman collection
```

## API Documentation

Interactive API documentation is available at:
- Local: http://localhost:3001/api-docs
- Swagger/OpenAPI spec: http://localhost:3001/api-docs.json

Import the Postman collection from `postman/DataMetrics.postman_collection.json` for testing.

## Database Schema

Key entities:
- **User** - User accounts with email/password or OAuth
- **Organization** - Multi-tenant workspaces
- **Role** - RBAC permissions (Admin, Manager, User)
- **Dashboard** - Custom analytics dashboards
- **Report** - Saved reports and visualizations
- **ApiKey** - API key management
- **Webhook** - Webhook configurations
- **Subscription** - Stripe subscription tracking

## Testing

```bash
# Backend tests
cd server
pnpm test
pnpm test:coverage

# Frontend tests
cd client
pnpm test
pnpm test:coverage

# E2E tests
pnpm test:e2e
```

## Deployment

### Environment Variables (Production)

Set these in your production environment:
```env
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@host:5432/db"
REDIS_URL="redis://host:6379"
JWT_SECRET="generate-strong-random-secret"
JWT_REFRESH_SECRET="generate-another-strong-secret"
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
FRONTEND_URL="https://yourdomain.com"
```

### Docker Production Build

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### GitHub Actions

CI/CD pipeline runs automatically on:
- Pull requests (lint, test, build)
- Push to main (deploy to staging)
- Tagged releases (deploy to production)

## Subscription Tiers

| Feature | Free | Pro | Enterprise |
|---------|------|-----|------------|
| Dashboards | 1 | Unlimited | Unlimited |
| Team Members | 3 | 10 | Unlimited |
| Data Retention | 30 days | 1 year | Unlimited |
| API Calls | 1k/month | 100k/month | Unlimited |
| Custom Reports | ❌ | ✅ | ✅ |
| Webhooks | ❌ | 5 | Unlimited |
| Priority Support | ❌ | ✅ | ✅ |
| White Label | ❌ | ❌ | ✅ |
| **Price** | Free | $49/mo | $299/mo |

## API Examples

### Authentication
```bash
# Register
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!","organizationName":"Acme Corp"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!"}'
```

### Analytics
```bash
# Get dashboard data
curl -X GET http://localhost:3001/api/analytics/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Create custom report
curl -X POST http://localhost:3001/api/reports \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Revenue Report","type":"revenue","dateRange":"30d"}'
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

- Documentation: https://docs.datametrics.io
- Issues: https://github.com/filipmarinca/datametrics-dashboard/issues
- Email: support@datametrics.io

---

Built with ⚡ by Filip Marinca
