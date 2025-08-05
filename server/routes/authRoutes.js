import express from 'express';
import {
  registerAdmin,
  loginAdmin,
  getAllAdmins,
  deleteAdmin
} from '../controllers/adminController.js';
import { validateAdminRegister, validateAdminLogin } from '../middleware/adminValidator.js';
// import verifyAdmin from '../middleware/auth.js';  // No longer needed for delete route

import { validationResult } from 'express-validator';

const router = express.Router();

const checkValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/register', validateAdminRegister, checkValidationErrors, registerAdmin);
router.post('/login', validateAdminLogin, checkValidationErrors, loginAdmin);

router.get('/admins', getAllAdmins);

// DELETE without authentication now
router.delete('/admins/:id', deleteAdmin);

export default router;
