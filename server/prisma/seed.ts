import { PrismaClient, Role, SubscriptionTier, SubscriptionStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create organizations
  const org1 = await prisma.organization.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme-corp',
      subscriptionTier: SubscriptionTier.ENTERPRISE,
    },
  });

  const org2 = await prisma.organization.upsert({
    where: { slug: 'techstart-io' },
    update: {},
    create: {
      name: 'TechStart.io',
      slug: 'techstart-io',
      subscriptionTier: SubscriptionTier.PRO,
    },
  });

  const org3 = await prisma.organization.upsert({
    where: { slug: 'demo-org' },
    update: {},
    create: {
      name: 'Demo Organization',
      slug: 'demo-org',
      subscriptionTier: SubscriptionTier.FREE,
    },
  });

  // Create users
  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@datametrics.io' },
    update: {},
    create: {
      email: 'admin@datametrics.io',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
      emailVerified: true,
      organizationId: org1.id,
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@datametrics.io' },
    update: {},
    create: {
      email: 'manager@datametrics.io',
      password: await bcrypt.hash('Manager123!', 10),
      firstName: 'Manager',
      lastName: 'User',
      role: Role.MANAGER,
      emailVerified: true,
      organizationId: org1.id,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@datametrics.io' },
    update: {},
    create: {
      email: 'user@datametrics.io',
      password: await bcrypt.hash('User123!', 10),
      firstName: 'Regular',
      lastName: 'User',
      role: Role.USER,
      emailVerified: true,
      organizationId: org2.id,
    },
  });

  // Create subscriptions
  await prisma.subscription.upsert({
    where: { organizationId: org1.id },
    update: {},
    create: {
      organizationId: org1.id,
      stripeSubscriptionId: 'sub_' + uuidv4(),
      status: SubscriptionStatus.ACTIVE,
      tier: SubscriptionTier.ENTERPRISE,
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.subscription.upsert({
    where: { organizationId: org2.id },
    update: {},
    create: {
      organizationId: org2.id,
      stripeSubscriptionId: 'sub_' + uuidv4(),
      status: SubscriptionStatus.ACTIVE,
      tier: SubscriptionTier.PRO,
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  // Create dashboards
  const dashboard1 = await prisma.dashboard.create({
    data: {
      name: 'Revenue Analytics',
      description: 'Track revenue trends and metrics',
      organizationId: org1.id,
      createdById: admin.id,
      config: {
        layout: [
          { id: 'revenue-chart', type: 'line', position: { x: 0, y: 0, w: 6, h: 4 } },
          { id: 'mrr-card', type: 'card', position: { x: 6, y: 0, w: 3, h: 2 } },
          { id: 'arr-card', type: 'card', position: { x: 9, y: 0, w: 3, h: 2 } },
        ],
      },
    },
  });

  const dashboard2 = await prisma.dashboard.create({
    data: {
      name: 'User Growth',
      description: 'Monitor user acquisition and engagement',
      organizationId: org1.id,
      createdById: manager.id,
      config: {
        layout: [
          { id: 'users-chart', type: 'bar', position: { x: 0, y: 0, w: 8, h: 4 } },
          { id: 'active-users', type: 'card', position: { x: 8, y: 0, w: 4, h: 2 } },
        ],
      },
    },
  });

  // Create reports
  await prisma.report.create({
    data: {
      name: 'Monthly Revenue Report',
      description: 'Comprehensive monthly revenue breakdown',
      type: 'revenue',
      organizationId: org1.id,
      createdById: admin.id,
      config: {
        dateRange: '30d',
        groupBy: 'day',
        metrics: ['total_revenue', 'mrr', 'arr'],
      },
    },
  });

  // Create API keys
  await prisma.apiKey.create({
    data: {
      name: 'Production API Key',
      key: 'dm_' + Buffer.from(uuidv4()).toString('base64').substring(0, 32),
      organizationId: org1.id,
      createdById: admin.id,
      permissions: ['read:analytics', 'write:data'],
    },
  });

  // Create webhooks
  await prisma.webhook.create({
    data: {
      name: 'Slack Notifications',
      url: 'https://hooks.slack.com/services/example',
      events: ['dashboard.created', 'report.exported'],
      secret: uuidv4(),
      organizationId: org1.id,
    },
  });

  // Create sample data points (last 30 days)
  const dataPoints = [];
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Revenue data
    dataPoints.push({
      type: 'revenue',
      value: Math.random() * 10000 + 5000,
      timestamp: date,
      organizationId: org1.id,
      metadata: { currency: 'USD' },
    });
    
    // User signups
    dataPoints.push({
      type: 'user_signup',
      value: Math.floor(Math.random() * 50 + 10),
      timestamp: date,
      organizationId: org1.id,
      metadata: { source: 'organic' },
    });
    
    // Conversions
    dataPoints.push({
      type: 'conversion',
      value: Math.random() * 0.1 + 0.02, // 2-12% conversion rate
      timestamp: date,
      organizationId: org1.id,
      metadata: { funnel: 'signup_to_paid' },
    });
  }

  await prisma.dataPoint.createMany({
    data: dataPoints,
  });

  // Create activities
  await prisma.activity.createMany({
    data: [
      {
        type: 'login',
        description: 'User logged in',
        userId: admin.id,
        metadata: { ip: '192.168.1.1' },
      },
      {
        type: 'dashboard_created',
        description: 'Created Revenue Analytics dashboard',
        userId: admin.id,
        metadata: { dashboardId: dashboard1.id },
      },
      {
        type: 'report_exported',
        description: 'Exported monthly revenue report to PDF',
        userId: manager.id,
        metadata: { format: 'pdf' },
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
  console.log('\n📊 Sample accounts:');
  console.log('Admin: admin@datametrics.io / Admin123!');
  console.log('Manager: manager@datametrics.io / Manager123!');
  console.log('User: user@datametrics.io / User123!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
