import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
export const signJwt = (payload) => jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
export const verifyJwt = (token) => jwt.verify(token, config.jwtSecret);
