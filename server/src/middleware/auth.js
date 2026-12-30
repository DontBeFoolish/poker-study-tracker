import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { COOKIE_NAME, SESSION_DAYS } from '../constants.js';
import { AppError } from '../errors.js';
import { User } from '../models/User.js';

export function signToken(userId) {
  return jwt.sign({ sub: String(userId) }, config.jwtSecret, { expiresIn: `${SESSION_DAYS}d` });
}

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
  };
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies ? req.cookies[COOKIE_NAME] : null;
    if (!token) throw new AppError(401, 'Not signed in');
    let payload;
    try {
      payload = jwt.verify(token, config.jwtSecret);
    } catch {
      throw new AppError(401, 'Session expired — sign in again');
    }
    if (!payload || typeof payload.sub !== 'string') throw new AppError(401, 'Not signed in');
    const user = await User.findById(payload.sub);
    if (!user) throw new AppError(401, 'Session expired — sign in again');
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}
