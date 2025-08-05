import express from 'express';
import {
  getResults,
  saveResult,
  deleteResultById
} from '../controllers/resultController.js';

const router = express.Router();

// Save a new result
router.post('/', saveResult);

// Get all results or filter by ?username=
router.get('/', (req, res, next) => {
  console.log('GET /api/results hit');
  next();
}, getResults);

// Delete a result by ID (no admin check)
router.delete('/:id', deleteResultById);

export default router;
