import { Router } from 'express';
import { authRequired } from '../../middleware/auth.js';
import { registerRules, loginRules, updateProfileRules, changePasswordRules } from './user.validators.js';
import { register, login, me, updateMe, changeMyPassword } from './user.controller.js';
import { asyncHandler } from '../../middleware/asyncHandler.js';

const r = Router();
r.post('/register', registerRules, asyncHandler(register));
r.post('/login',    loginRules,    asyncHandler(login));
r.get('/me',        authRequired,  asyncHandler(me));
r.patch('/me',      authRequired,  updateProfileRules,  asyncHandler(updateMe));
r.post('/me/password', authRequired, changePasswordRules, asyncHandler(changeMyPassword));
export default r;
