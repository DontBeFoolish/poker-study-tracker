import mongoose from 'mongoose';
import { STAKE_NAMES } from '../constants.js';

const sessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true },
    stake: { type: String, required: true, enum: STAKE_NAMES },
    tables: { type: Number, default: 3, min: 1, max: 12 },
    hands: { type: Number, default: 0, min: 0 },
    minutes: { type: Number, default: 0, min: 0 },
    result: { type: Number, default: 0 },
    energy: { type: Number, default: 3, min: 1, max: 5 },
    tilt: { type: Number, default: 1, min: 1, max: 5 },
    focus: { type: Number, default: 3, min: 1, max: 5 },
    reviewed: { type: Number, default: 0, min: 0 },
    leakId: { type: mongoose.Schema.Types.ObjectId, ref: 'Leak', default: null },
    notes: { type: String, default: '', maxlength: 5000 },
  },
  { timestamps: true }
);

sessionSchema.index({ userId: 1, date: 1 });

export const Session = mongoose.model('Session', sessionSchema);
