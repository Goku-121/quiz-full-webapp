import express from 'express';
import Setting from '../models/Setting.js';

const router = express.Router();



router.get('/timer', async (req, res) => {
  try {
    const setting = await Setting.findOne({ name: 'quiz_timer' });
    
    // If no setting exists, create default
    if (!setting) {
      const newSetting = new Setting({ name: 'quiz_timer', minutes: 30 });
      await newSetting.save();
      return res.json({ minutes: 30 });
    }
    
    res.json({ minutes: setting.minutes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


router.post('/timer', async (req, res) => {
  const { minutes } = req.body;

  // Validate input
  if (typeof minutes !== 'number' || minutes < 10 || minutes > 60) {
    return res.status(400).json({ error: 'Timer must be between 10-60 minutes' });
  }

  try {
    const setting = await Setting.findOneAndUpdate(
      { name: 'quiz_timer' },
      { minutes, updatedAt: Date.now() },
      { new: true, upsert: true }
    );
    
    res.json({ 
      success: true, 
      minutes: setting.minutes,
      updatedAt: setting.updatedAt
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update timer' });
  }
});

export default router;