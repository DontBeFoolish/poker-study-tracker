import mongoose from 'mongoose';

const leakSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    evidence: { type: String, default: '', maxlength: 5000 },
    cost: { type: String, default: '', maxlength: 160 },
    drill: { type: String, default: '', maxlength: 5000 },
    status: { type: String, enum: ['open', 'watching', 'fixed'], default: 'open' },
    reviewDate: { type: String, default: '' },
    notes: { type: String, default: '', maxlength: 600 },
  },
  { timestamps: true }
);

leakSchema.index({ userId: 1, createdAt: 1 });

export const Leak = mongoose.model('Leak', leakSchema);
