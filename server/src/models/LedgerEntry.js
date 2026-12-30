import mongoose from 'mongoose';

const ledgerEntrySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true },
    type: { type: String, required: true, enum: ['deposit', 'withdrawal', 'adjustment'] },
    amount: { type: Number, required: true },
    note: { type: String, default: '', maxlength: 300 },
  },
  { timestamps: true }
);

export const LedgerEntry = mongoose.model('LedgerEntry', ledgerEntrySchema);
