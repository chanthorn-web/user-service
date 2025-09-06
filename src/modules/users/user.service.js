import { prisma } from '../../db/prisma.js';
import { hashPassword, verifyPassword } from '../../utils/password.js';

export async function createUser({ email, password, name }) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw Object.assign(new Error('Email already in use'), { status: 409 });
  const passwordHash = await hashPassword(password);
  return prisma.user.create({ data: { email, passwordHash, name: name ?? null } });
}

export async function authenticate({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  }
  return user;
}

export async function updateProfile(userId, { name }) {
  return prisma.user.update({ where: { id: userId }, data: { name } });
}

export async function changePassword(userId, { currentPassword, newPassword }) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !(await verifyPassword(currentPassword, user.passwordHash))) {
    throw Object.assign(new Error('Invalid current password'), { status: 400 });
  }
  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
  return true;
}
