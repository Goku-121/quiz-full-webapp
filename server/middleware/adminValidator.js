import { body } from 'express-validator';

export const validateAdminRegister = [
  body('adminID')
    .notEmpty().withMessage('Please include a valid Admin ID')
    .isLength({ min: 11, max: 13 }).withMessage('Admin ID must be 11-13 digits'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

export const validateAdminLogin = [
  body('adminID').notEmpty().withMessage('Please include a valid Admin ID'),
  body('password').notEmpty().withMessage('Password is required'),
];
