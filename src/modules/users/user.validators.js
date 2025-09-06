import { body } from 'express-validator';

export const registerRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 8 }),
  body('name').optional().isString().isLength({ min: 1 })
];

export const loginRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').isString().notEmpty()
];

export const updateProfileRules = [
  body('name').optional().isString().isLength({ min: 1 })
];

export const changePasswordRules = [
  body('currentPassword').isString().notEmpty(),
  body('newPassword').isString().isLength({ min: 8 })
];
