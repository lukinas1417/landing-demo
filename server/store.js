import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    interest: { type: String, required: true },
    plan: { type: String, required: true },
    message: String,
    consent: { type: Boolean, required: true },
    fingerprint: { type: String, required: true, unique: true },
    notifiedAt: { type: Date, default: null },
    attempts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export async function createMongoStore(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  const Lead = mongoose.model('Lead', schema);
  await Lead.init(); // the unique index must exist before the first insert
  return {
    async save(lead) {
      try {
        await Lead.create(lead);
        return { created: true };
      } catch (error) {
        if (error.code === 11000) return { created: false };
        throw error;
      }
    },
    async pending(maxAttempts) {
      const rows = await Lead.find({ notifiedAt: null, attempts: { $lt: maxAttempts } }).sort({ createdAt: 1 }).limit(50);
      return rows.map((row) => row.toObject({ virtuals: true }));
    },
    markSent: (id) => Lead.updateOne({ _id: id }, { notifiedAt: new Date() }),
    markFailed: (id) => Lead.updateOne({ _id: id }, { $inc: { attempts: 1 } }),
  };
}
