import mongoose from 'mongoose';

const weeklyReviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    weekOf: { type: String, required: true },
    hands: { type: Number, default: 0, min: 0 },
    sessions: { type: Number, default: 0, min: 0 },
    studyHours: { type: Number, default: 0, min: 0 },
    result: { type: Number, default: 0 },
    processScore: { type: Number, default: 3, min: 1, max: 5 },
    biggestWin: { type: String, default: '', maxlength: 5000 },
    biggestLeak: { type: String, default: '', maxlength: 5000 },
    nextFocus: { type: String, required: true, maxlength: 5000 },
    notes: { type: String, default: '', maxlength: 5000 },
    savedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

weeklyReviewSchema.index({ userId: 1, weekOf: 1 }, { unique: true });

export const WeeklyReview = mongoose.model('WeeklyReview', weeklyReviewSchema);
