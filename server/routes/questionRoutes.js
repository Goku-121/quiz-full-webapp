import express from 'express';
import Question from '../models/Question.js';

const router = express.Router();

// Get all questions (no auth)
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new question (no auth now)
router.post('/', async (req, res) => {
  const { question, options, correctAnswer } = req.body;

  if (!question || !options || correctAnswer === undefined) {
    return res.status(400).json({ message: 'Question, options, and correctAnswer are required' });
  }

  try {
    const newQuestion = new Question({
      question,
      options,
      correctAnswer,
    });

    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete question by ID (no auth)
router.delete('/:id', async (req, res) => {
  try {
    const deletedQuestion = await Question.findByIdAndDelete(req.params.id);
    if (!deletedQuestion) {
      return res.status(404).json({ message: 'Question not found' });
    }
    res.json({ message: 'Question deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
