const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedMongoDB() {
  try {
    console.log('Connecting to MongoDB...');
    
    // Create admin user
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const admin = await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@nextus.com',
        password: hashedPassword,
        role: 'ADMIN'
      }
    });
    
    console.log('Admin user created:', admin);

    // Add sample courses
    const courses = [
      {
        title: 'AWS Cloud Practitioner Complete Course',
        description: 'Master AWS fundamentals and prepare for the Cloud Practitioner certification. Learn core AWS services, pricing, and architecture best practices.',
        price: 89.99,
        imageURL: '/images/aws-course.jpg'
      },
      {
        title: 'Machine Learning with Python',
        description: 'Learn machine learning algorithms, neural networks, and deep learning using Python. Build real-world ML projects from scratch.',
        price: 129.99,
        imageURL: '/images/ml-course.jpg'
      },
      {
        title: 'React.js Complete Developer Course',
        description: 'Master React.js from basics to advanced concepts. Build modern web applications with hooks, context, and Redux.',
        price: 79.99,
        imageURL: '/images/react-course.jpg'
      }
    ];

    for (const course of courses) {
      await prisma.course.create({ data: course });
    }
    console.log('Courses created successfully');

    // Add sample vouchers
    const vouchers = [
      {
        platform: 'AWS',
        price: 100,
        expiryDate: new Date('2024-12-31'),
        description: 'AWS Certified Cloud Practitioner (CLF-C01) exam voucher. Valid for one exam attempt.',
        imageURL: '/images/aws-voucher.jpg'
      },
      {
        platform: 'Azure',
        price: 165,
        expiryDate: new Date('2024-12-31'),
        description: 'Microsoft Azure Fundamentals (AZ-900) exam voucher. Perfect for beginners.',
        imageURL: '/images/azure-voucher.jpg'
      },
      {
        platform: 'GCP',
        price: 200,
        expiryDate: new Date('2024-12-31'),
        description: 'Google Cloud Digital Leader certification exam voucher. Entry-level cloud certification.',
        imageURL: '/images/gcp-voucher.jpg'
      }
    ];

    for (const voucher of vouchers) {
      await prisma.voucher.create({ data: voucher });
    }
    console.log('Vouchers created successfully');

    // Add sample projects
    const projects = [
      {
        title: 'Customer Service AI Assistant',
        description: 'Intelligent chatbot for handling customer inquiries, support tickets, and providing 24/7 customer service with natural language processing.',
        category: 'AI_AGENT',
        price: 2999,
        imageURL: '/images/ai-assistant.jpg'
      },
      {
        title: 'Full-Stack Web Application Development',
        description: 'End-to-end development of modern web applications using React, Node.js, and cloud databases. Includes UI/UX design, API development, testing, and deployment.',
        category: 'SOFTWARE_DESIGN',
        price: 15000,
        imageURL: '/images/web-dev.jpg'
      },
      {
        title: 'Technical Documentation Suite',
        description: 'Comprehensive technical documentation including API docs, user manuals, installation guides, and knowledge base creation with maintenance support.',
        category: 'DOCS_SUPPORT',
        price: 5000,
        imageURL: '/images/docs-support.jpg'
      }
    ];

    for (const project of projects) {
      await prisma.project.create({ data: project });
    }
    console.log('Projects created successfully');

    console.log('MongoDB seeded successfully!');
  } catch (error) {
    console.error('Error seeding MongoDB:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedMongoDB();