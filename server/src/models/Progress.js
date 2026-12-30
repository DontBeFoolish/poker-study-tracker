import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    lessonId: { type: String, required: true },
    done: { type: Boolean, default: false },
    note: { type: String, default: '', maxlength: 10000 },
    date: { type: String, default: '' },
  },
  { _id: false }
);

const gateSchema = new mongoose.Schema(
  {
    stageId: { type: String, required: true },
    checked: { type: [Number], default: [] },
    notes: { type: String, default: '', maxlength: 10000 },
  },
  { _id: false }
);

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    lessons: { type: [lessonSchema], default: [] },
    gates: { type: [gateSchema], default: [] },
  },
  { timestamps: true }
);

export const Progress = mongoose.model('Progress', progressSchema);
