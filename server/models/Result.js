import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  points: {
    type: Number,
    required: true
  },
  attempts: {
    type: Number,
    default: 1
  },
  achieved: {
    type: String,
    enum: ['Pass', 'Fail'],
    required: true
  },
  answers: {
    type: [Number],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Result', resultSchema);