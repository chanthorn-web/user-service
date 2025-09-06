import { Router } from 'express';
const r = Router();
r.get('/', (_req, res) => res.json({ ok: true, service: 'user-service', time: new Date().toISOString() }));
export default r;
