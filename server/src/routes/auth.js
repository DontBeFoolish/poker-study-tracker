import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { createHash, timingSafeEqual } from 'node:crypto';
import { rateLimit } from 'express-rate-limit';
import { config } from '../config.js';
import { AppError } from '../errors.js';
import { ah } from '../errors.js';
import { User, publicUser } from '../models/User.js';
import { loginSchema, passwordChangeSchema, registerSchema } from '../schemas.js';
import { parse } from '../validate.js';
import { clearAuthCookie, requireAuth, setAuthCookie, signToken } from '../middleware/auth.js';

const BCRYPT_ROUNDS = 11;

// Hash-then-compare so the comparison is constant time regardless of length.
function safeEqual(a, b) {
  const ha = createHash('sha256').update(String(a), 'utf8').digest();
  const hb = createHash('sha256').update(String(b), 'utf8').digest();
  return timingSafeEqual(ha, hb);
}

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => config.isTest,
  message: { error: 'Too many attempts — wait a few minutes and try again.' },
});

const router = Router();

router.post(
  '/register',
  limiter,
  ah(async (req, res) => {
    if (!config.allowSignup) {
      throw new AppError(403, 'Registration is currently closed.');
    }
    const rawCode = req.body && typeof req.body.signupCode === 'string' ? req.body.signupCode.trim() : '';
    if (!rawCode || !safeEqual(rawCode, config.signupCode)) {
      throw new AppError(403, 'That signup code is not valid.');
    }
    const body = parse(registerSchema, req.body ?? {});
    const existing = await User.findOne({ email: body.email });
    if (existing) throw new AppError(409, 'An account with that email already exists.');

    const passwordHash = await bcrypt.hash(body.password, BCRYPT_ROUNDS);
    let user;
    try {
      user = await User.create({ email: body.email, passwordHash });
    } catch (err) {
      if (err && err.code === 11000) throw new AppError(409, 'An account with that email already exists.');
      throw err;
    }
    setAuthCookie(res, signToken(user._id));
    res.status(201).json({ user: publicUser(user) });
  })
);

router.post(
  '/login',
  limiter,
  ah(async (req, res) => {
    const body = parse(loginSchema, req.body ?? {});
    const user = await User.findOne({ email: body.email });
    const ok = user ? await bcrypt.compare(body.password, user.passwordHash) : false;
    if (!ok) throw new AppError(401, 'Invalid email or password.');
    setAuthCookie(res, signToken(user._id));
    res.json({ user: publicUser(user) });
  })
);

router.post(
  '/password',
  requireAuth,
  ah(async (req, res) => {
    const body = parse(passwordChangeSchema, req.body ?? {});
    const ok = await bcrypt.compare(body.currentPassword, req.user.passwordHash);
    if (!ok) throw new AppError(400, 'Current password is incorrect.');
    req.user.passwordHash = await bcrypt.hash(body.newPassword, BCRYPT_ROUNDS);
    await req.user.save();
    // Re-issue the session cookie so this device stays signed in.
    setAuthCookie(res, signToken(req.user._id));
    res.json({ user: publicUser(req.user) });
  })
);

router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.status(204).end();
});

router.get(
  '/me',
  requireAuth,
  ah(async (req, res) => {
    res.json({ user: publicUser(req.user) });
  })
);

export default router;
