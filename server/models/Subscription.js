import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  seats: {
    type: Number,
    required: true
  },
  active: {
    type: Number,
    required: true
  },
  costPerSeat: {
    type: Number,
    required: true
  },
  logo: {
    type: String,
    default: "⚙️"
  }
});

export default mongoose.model('Subscription', SubscriptionSchema);
