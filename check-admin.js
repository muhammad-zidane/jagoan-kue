const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function checkAdmin() {
  const email = 'admin@tokokue.com';
  let user = await prisma.user.findUnique({ where: { email } });
  
  const hashedPassword = await bcrypt.hash('password', 10);
  
  if (user) {
    console.log('User found, updating password to "password" and role to "admin"');
    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword, role: 'admin' }
    });
  } else {
    console.log('User not found, creating admin user...');
    await prisma.user.create({
      data: {
        name: 'Admin Toko',
        email,
        password: hashedPassword,
        role: 'admin'
      }
    });
  }
  
  console.log('Done.');
}

checkAdmin().catch(console.error).finally(() => prisma.$disconnect());
