import { validationResult } from 'express-validator';
import { createUser, authenticate, updateProfile, changePassword } from './user.service.js';
import { signJwt } from '../../utils/jwt.js';
import { publicUserSelect } from './user.select.js';
import { prisma } from '../../db/prisma.js';

const withErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error('Validation error');
    err.status = 422;
    err.details = errors.array();
    throw err;
  }
};

export const register = async (req, res) => {
  withErrors(req);
  const user = await createUser(req.body);
  res.status(201).json({ user: await prisma.user.findUnique({ where: { id: user.id }, select: publicUserSelect }) });
};

export const login = async (req, res) => {
  withErrors(req);
  const user = await authenticate(req.body);
  const token = signJwt({ sub: user.id, email: user.email });
  res.json({ token, user: await prisma.user.findUnique({ where: { id: user.id }, select: publicUserSelect }) });
};

export const me = async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: publicUserSelect });
  res.json({ user });
};

export const updateMe = async (req, res) => {
  withErrors(req);
  const updated = await updateProfile(req.user.id, req.body);
  res.json({ user: await prisma.user.findUnique({ where: { id: updated.id }, select: publicUserSelect }) });
};

export const changeMyPassword = async (req, res) => {
  withErrors(req);
  await changePassword(req.user.id, req.body);
  res.status(204).end();
};
