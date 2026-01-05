import { PrismaClient } from '../src/generated/client/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { config } from 'dotenv';

config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Starting seeding...');

    // Delete existing templates first to ensure fresh state
    await prisma.template.deleteMany({});

    await prisma.template.create({
        data: {
            name: 'Professional Outreach',
            purpose: 'outreach',
            tone: 'professional',
            subjectTemplate: 'Proposal for Customized {system_type} System for {company_name}',
            template: `Subject: Proposal for Customized {system_type} System for {company_name}

Dear {recipient_name},

I hope this email finds you well.

My name is {sender_name}, and I am reaching out from {sender_company} with a proposal that I believe could significantly benefit {company_name}.

We specialize in developing tailored software solutions, and I wanted to propose building a custom {system_type} system designed specifically for your needs. Key features would include:

{features_formatted}

This system would streamline your operations, improve efficiency, and provide a competitive edge tailored to your business.

I would be delighted to discuss this in more detail and explore how we can customize it further to meet your exact requirements.

Please let me know a convenient time for a brief call, or feel free to reply with any questions.

Thank you for your time and consideration. I look forward to the possibility of working together.

Best regards,
{sender_name}
{sender_position}
{sender_company}
{sender_email}
{sender_phone}`,
        },
    });

    console.log(`✅ Seeded Professional Outreach template successfully!`);
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
        await pool.end();
        console.log('🔌 Database connection closed.');
    });
