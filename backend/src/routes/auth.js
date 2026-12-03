const express = require('express');
const { z } = require('zod');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const authController = require('../controllers/authController');

const router = express.Router();

const registerSchema = z
  .object({
    email: z.string().trim().email(),
    password: z.string().min(8),
    name: z.string().trim().min(1),
    role: z.enum(['KITCHEN', 'NGO']),
    address: z.string().trim().min(1).optional(),
    lat: z.number().min(-90).max(90).optional(),
    lng: z.number().min(-180).max(180).optional(),
    capacity: z.number().int().min(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role !== 'NGO' && data.capacity !== undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['capacity'],
        message: 'capacity is only allowed for NGO role',
      });
    }
  });

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.get('/me', auth, authController.me);

module.exports = router;
