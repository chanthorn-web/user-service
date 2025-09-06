import { verifyJwt } from '../utils/jwt.js';

export const authRequired = (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(Object.assign(new Error('Unauthorized'), { status: 401 }));
  try {
    const payload = verifyJwt(token);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch {
    next(Object.assign(new Error('Unauthorized'), { status: 401 }));
  }
};
