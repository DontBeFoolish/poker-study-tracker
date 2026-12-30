import { z } from 'zod';
import { STAKE_NAMES } from './constants.js';
import { isDateStr } from './validate.js';

const finiteNumber = z.number().refine(Number.isFinite, 'Must be a finite number');
const objectIdString = z.string().regex(/^[a-f0-9]{24}$/i, 'Invalid id');

export const dateStr = z.string().refine(isDateStr, 'Use a valid YYYY-MM-DD date');
export const optionalDateStr = z.union([z.literal(''), dateStr]);

const emptyToNull = z
  .union([z.literal(''), z.null(), objectIdString])
  .optional()
  .transform((v) => (v ? v : null));

export const registerSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'),
  password: z.string().min(10, 'Password must be at least 10 characters').max(200, 'Password is too long'),
  signupCode: z.string().max(200).optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().max(254),
  password: z.string().min(1).max(200),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1, 'Enter your current password').max(200),
  newPassword: z.string().min(10, 'New password must be at least 10 characters').max(200),
});

export const sessionSchema = z.object({
  date: dateStr,
  stake: z.enum(STAKE_NAMES),
  tables: z.number().int().min(1).max(12),
  hands: z.number().int().min(0).max(1000000),
  minutes: z.number().int().min(0).max(1440),
  result: finiteNumber.pipe(z.number().min(-1e7).max(1e7)),
  energy: z.number().int().min(1).max(5),
  tilt: z.number().int().min(1).max(5),
  focus: z.number().int().min(1).max(5),
  reviewed: z.number().int().min(0).max(100000),
  leakId: emptyToNull,
  notes: z.string().max(5000).optional().default(''),
});

export const ledgerSchema = z.object({
  date: dateStr,
  type: z.enum(['deposit', 'withdrawal', 'adjustment']),
  amount: finiteNumber.pipe(z.number().min(-1e7).max(1e7)).refine((v) => v !== 0, 'Amount cannot be zero'),
  note: z.string().max(300).optional().default(''),
});

export const leakSchema = z.object({
  date: dateStr,
  title: z.string().trim().min(1, 'Give the leak a short, specific title').max(160),
  evidence: z.string().max(5000).optional().default(''),
  cost: z.string().max(160).optional().default(''),
  drill: z.string().max(5000).optional().default(''),
  status: z.enum(['open', 'watching', 'fixed']).optional().default('open'),
  reviewDate: optionalDateStr.optional().default(''),
  notes: z.string().max(600).optional().default(''),
});

export const drillSchema = z.object({
  date: dateStr,
  type: z.string().trim().min(1).max(80).optional().default('Other'),
  name: z.string().trim().min(1, 'Name the drill').max(160),
  minutes: z.number().int().min(1, 'Enter at least 1 minute').max(1440),
  score: z.union([z.null(), z.number().int().min(0).max(100)]).optional().default(null),
  notes: z.string().max(3000).optional().default(''),
});

export const lessonProgressSchema = z.object({
  done: z.boolean(),
  note: z.string().max(10000).optional().default(''),
  date: optionalDateStr.optional().default(''),
});

// Partial updates: omitted fields stay undefined so the route leaves them untouched.
export const gateProgressSchema = z
  .object({
    checked: z.record(z.string(), z.boolean()).optional(),
    notes: z.string().max(10000).optional(),
  })
  .refine((v) => v.checked !== undefined || v.notes !== undefined, 'Nothing to update');

export const reviewSchema = z.object({
  hands: z.number().int().min(0).max(100000000),
  sessions: z.number().int().min(0).max(1000000),
  studyHours: finiteNumber.pipe(z.number().min(0).max(1000000)),
  result: finiteNumber.pipe(z.number().min(-1e7).max(1e7)),
  processScore: z.number().int().min(1).max(5),
  biggestWin: z.string().max(5000).optional().default(''),
  biggestLeak: z.string().max(5000).optional().default(''),
  nextFocus: z.string().trim().min(1, "Write next week's ONE focus and drill").max(5000),
  notes: z.string().max(5000).optional().default(''),
  savedAt: z.string().optional(),
});

export const settingsPatchSchema = z
  .object({
    startingBankroll: finiteNumber.pipe(z.number().min(0).max(1e9)),
    currentStake: z.enum(STAKE_NAMES),
    weeklyHandsGoal: z.number().int().min(0).max(1000000),
    weeklySessionsGoal: z.number().int().min(1).max(100),
    weeklyStudyHoursGoal: finiteNumber.pipe(z.number().min(0).max(1000)),
  })
  .partial();

export const profileSchema = z
  .object({
    settings: settingsPatchSchema.optional(),
    focusLeakId: z.union([z.null(), objectIdString]).optional(),
  })
  .refine((v) => v.settings !== undefined || v.focusLeakId !== undefined, 'Nothing to update');
