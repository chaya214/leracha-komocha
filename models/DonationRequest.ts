import { Schema, model, models } from 'mongoose';

const DonationRequestSchema = new Schema({
  orderType: {
    type: String,
    enum: ['donation', 'free_package', 'monthly_package'],
    default: 'donation',
  },
  donationType: { type: String, enum: ['kollel', 'halacha'], required: true },
  amount: { type: Number, required: true },
  donorName: { type: String, default: '' },
  dedication: { type: String, default: '' },
  wantsPackage: { type: Boolean, default: false },
  deliveryMethod: { type: String, enum: ['pickup', 'delivery'] },
  packageAddress: { type: String, default: '' },
  contactEmail: { type: String, trim: true, lowercase: true, default: '' },
  contactPhone: { type: String, trim: true, default: '' },
  status: { type: String, enum: ['pending_payment', 'registered'], default: 'pending_payment' },
  createdAt: { type: Date, default: Date.now },
});

export const DonationRequest = models.DonationRequest || model('DonationRequest', DonationRequestSchema);
