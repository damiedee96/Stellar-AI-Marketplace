/**
 * Database seed script — populates test data for local development.
 * Run with: npx tsx src/db/seed.ts
 */
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create test provider
  const provider = await prisma.user.upsert({
    where:  { email: 'provider@example.com' },
    update: {},
    create: {
      email:        'provider@example.com',
      name:         'Demo Provider',
      passwordHash: await bcrypt.hash('password123', 12),
      role:         'PROVIDER',
      isVerified:   true,
    },
  });

  // Create test buyer
  const buyer = await prisma.user.upsert({
    where:  { email: 'buyer@example.com' },
    update: {},
    create: {
      email:        'buyer@example.com',
      name:         'Demo Buyer',
      passwordHash: await bcrypt.hash('password123', 12),
      role:         'BUYER',
    },
  });

  // Create sample services
  const services = [
    {
      name:        'GPT-4 Turbo Proxy',
      slug:        'gpt-4-turbo-proxy',
      description: 'Enterprise-grade GPT-4 Turbo access with caching and audit logs.',
      category:    'Language & Chat',
      tags:        ['nlp', 'gpt-4', 'text-generation'],
      endpoint:    'https://api.example.com/gpt4',
      status:      'ACTIVE' as const,
      isVerified:  true,
      providerId:  provider.id,
      pricing: {
        create: {
          model:    'PER_USE' as const,
          amount:   0.02,
          currency: 'XLM',
          unit:     'request',
        },
      },
    },
    {
      name:        'Code Review Agent',
      slug:        'code-review-agent',
      description: 'Automated code reviews with security scanning and refactoring suggestions.',
      category:    'Code Intelligence',
      tags:        ['code-review', 'security', 'refactoring'],
      endpoint:    'https://api.example.com/code-review',
      status:      'ACTIVE' as const,
      isVerified:  true,
      providerId:  provider.id,
      pricing: {
        create: {
          model:    'PER_USE' as const,
          amount:   0.05,
          currency: 'XLM',
          unit:     'review',
        },
      },
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where:  { slug: service.slug },
      update: {},
      create: service,
    });
  }

  console.log('✅ Seed complete');
  console.log('   Provider: provider@example.com / password123');
  console.log('   Buyer:    buyer@example.com    / password123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
