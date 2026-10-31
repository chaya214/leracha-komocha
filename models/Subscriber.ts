import mongoose, { Schema, model, models } from 'mongoose';

const SubscriberSchema = new Schema({
  name: { type: String, default: '' },
  email: { type: String, trim: true, lowercase: true, default: '' },
  whatsapp: { type: String, trim: true, default: '' },
  source: { type: String, enum: ['email', 'whatsapp', 'homepage'], default: 'homepage' },
  createdAt: { type: Date, default: Date.now },
});

export const Subscriber = models.Subscriber || model('Subscriber', SubscriberSchema);
