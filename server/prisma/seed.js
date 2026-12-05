import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

const INITIAL_PROJECTS = [
  {
    title: 'ConstructFlow ERP',
    slug: 'constructflow-erp',
    summary: 'Full-featured Construction ERP platform for project, site, inventory, and accounts management.',
    description: [
      'ConstructFlow is a modern, full-featured Construction ERP platform designed to simplify and streamline construction project management.',
      'It brings essential business operations together, including project management, site operations, inventory, procurement, vendor management, accounts, HR, and more.',
      'Built to make construction workflows faster, smarter, and more organized, ConstructFlow provides a centralized platform for managing projects efficiently.',
      'The application uses React, TypeScript, PostgreSQL, Prisma ORM, and AWS services including S3 and RDS.',
      'Want to explore the application? Use the demo credentials below to experience the platform.',
      'Demo Username: admin@constructflow.com',
      'Demo Password: password',
    ],
    techStack: ['React', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'AWS S3', 'AWS RDS'],
    liveUrl: 'https://final-erp-kappa.vercel.app/',
    imageUrl: '/images/project-1.png',
    finderPosition: 'top-10 left-5',
    windowPosition: 'top-[5vh] left-5',
    featured: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    title: 'Engage365 CRM',
    slug: 'engage365-crm',
    summary: 'Modern CRM platform for lead management, team coordination, and customer engagement.',
    description: [
      'Engage365 is a modern, full-featured CRM platform designed to streamline lead management, team coordination, and customer engagement.',
      'It provides dedicated dashboards for Administrators, Team Leads, and Employees, enabling efficient lead distribution, employee management, and workflow tracking.',
      'The platform includes advanced lead management with search, filtering, sorting, pagination, employee mapping, call reviews, follow-up notes, and email templates.',
      'Built to improve team productivity and simplify customer relationship management, Engage365 brings essential business operations together in one centralized platform.',
      'The application is developed using React, TypeScript, Vite, Node.js, Express.js, PostgreSQL, and Prisma ORM.',
      'Want to explore the application? Use the demo credentials below to experience the platform.',
      'Demo Username: admin@enagage365.com',
      'Demo Password: password',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    liveUrl: 'https://engage365.vercel.app/',
    imageUrl: '/images/project-2.png',
    finderPosition: 'top-52 right-80',
    windowPosition: 'top-[20vh] left-7',
    featured: true,
    isPublished: true,
    sortOrder: 2,
  },
  {
    title: 'Food Delivery App',
    slug: 'food-delivery-app',
    summary: 'Mobile food ordering application built with React Native for iOS and Android.',
    description: [
      'Our Food Delivery App is a fast and convenient way to order meals from your favorite restaurants.',
      'Instead of making calls or waiting in line, you can browse menus, customize orders, and track deliveries in real time.',
      'Think of it like having your favorite restaurants in your pocket—ready to deliver anytime, anywhere.',
      'It’s built with React Native, so it works smoothly on both iOS and Android with a clean, modern design.',
    ],
    techStack: ['React Native', 'Expo', 'JavaScript'],
    liveUrl: 'https://youtu.be/LKrX390fJMw?si=cExkuVhf2DTV9G2-',
    designUrl: 'https://google.com',
    imageUrl: '/images/project-3.png',
    finderPosition: 'top-10 left-80',
    windowPosition: 'top-[33vh] left-7',
    featured: false,
    isPublished: true,
    sortOrder: 3,
  },
];

async function main() {
  const adminName = process.env.ADMIN_NAME || 'Abir Banerjee';
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@abirportfolio.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      passwordHash,
      role: 'ADMIN',
    },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'ADMIN',
    },
  });

  console.log(`Seeded admin user: ${admin.email} (${admin.id})`);

  for (const project of INITIAL_PROJECTS) {
    const saved = await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        ...project,
        createdById: admin.id,
      },
      create: {
        ...project,
        createdById: admin.id,
      },
    });
    console.log(`Seeded project: ${saved.title} (${saved.slug})`);
  }
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
