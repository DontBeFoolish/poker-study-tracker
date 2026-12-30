import mongoose from 'mongoose';

const drillLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true },
    type: { type: String, default: 'Other', maxlength: 80 },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    minutes: { type: Number, default: 0, min: 0 },
    score: { type: Number, default: null, min: 0, max: 100 },
    notes: { type: String, default: '', maxlength: 3000 },
  },
  { timestamps: true }
);

drillLogSchema.index({ userId: 1, date: 1 });

export const DrillLog = mongoose.model('DrillLog', drillLogSchema);
