// controllers/resultController.js
import Result from '../models/Result.js';

// Save a quiz result
export const saveResult = async (req, res) => {
  try {
    const result = new Result(req.body);
    const savedResult = await result.save();
    res.status(201).json(savedResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get results (optionally filtered by username)
export const getResults = async (req, res) => {
  try {
    const username = req.query.username;
    const query = username ? { username } : {};
    const results = await Result.find(query).sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a quiz result by ID
export const deleteResultById = async (req, res) => {
  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ message: 'Result deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
