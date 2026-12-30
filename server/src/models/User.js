import mongoose from 'mongoose';
import { DEFAULT_SETTINGS, STAKE_NAMES } from '../constants.js';

const settingsSchema = new mongoose.Schema(
  {
    startingBankroll: { type: Number, default: DEFAULT_SETTINGS.startingBankroll, min: 0 },
    currentStake: { type: String, default: DEFAULT_SETTINGS.currentStake, enum: STAKE_NAMES },
    weeklyHandsGoal: { type: Number, default: DEFAULT_SETTINGS.weeklyHandsGoal, min: 0 },
    weeklySessionsGoal: { type: Number, default: DEFAULT_SETTINGS.weeklySessionsGoal, min: 1 },
    weeklyStudyHoursGoal: { type: Number, default: DEFAULT_SETTINGS.weeklyStudyHoursGoal, min: 0 },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    settings: { type: settingsSchema, default: () => ({}) },
    focusLeakId: { type: mongoose.Schema.Types.ObjectId, ref: 'Leak', default: null },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);

export function settingsOf(user) {
  const s = user.settings || {};
  return {
    startingBankroll: Number.isFinite(s.startingBankroll) ? s.startingBankroll : DEFAULT_SETTINGS.startingBankroll,
    currentStake: STAKE_NAMES.includes(s.currentStake) ? s.currentStake : DEFAULT_SETTINGS.currentStake,
    weeklyHandsGoal: Number.isFinite(s.weeklyHandsGoal) ? s.weeklyHandsGoal : DEFAULT_SETTINGS.weeklyHandsGoal,
    weeklySessionsGoal: Number.isFinite(s.weeklySessionsGoal) ? s.weeklySessionsGoal : DEFAULT_SETTINGS.weeklySessionsGoal,
    weeklyStudyHoursGoal: Number.isFinite(s.weeklyStudyHoursGoal)
      ? s.weeklyStudyHoursGoal
      : DEFAULT_SETTINGS.weeklyStudyHoursGoal,
  };
}

export function publicUser(user) {
  return {
    id: String(user._id),
    email: user.email,
    settings: settingsOf(user),
    focusLeakId: user.focusLeakId ? String(user.focusLeakId) : null,
  };
}
