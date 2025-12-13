import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    default: 'quiz_timer'
  },
  minutes: {
    type: Number,
    required: true,
    default: 30,
    min: 10,
    max: 60
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Setting', settingSchema);