import mongoose from 'mongoose';

function arrayLimit(val) {
  return val.length === 4;
}

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  options: {
    type: [String],
    required: true,
    validate: [arrayLimit, 'Exactly 4 options required'],
  },
  correctAnswer: {
    type: Number,
    required: true,
    min: 0,
    max: 3,
  },
  // category and difficulty removed to keep it simple
});

export default mongoose.model('Question', questionSchema);
