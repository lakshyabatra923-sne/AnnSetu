const express = require('express');
const { z } = require('zod');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const notificationController = require('../controllers/notificationController');

const router = express.Router();

const idParamSchema = z.object({
  id: z.string().uuid(),
});

const listQuerySchema = z.object({
  unread: z.enum(['true', 'false']).optional(),
});

router.get(
  '/',
  auth,
  requireRole('KITCHEN', 'NGO', 'ADMIN'),
  validate.query(listQuerySchema),
  notificationController.getNotifications
);

router.patch(
  '/read-all',
  auth,
  requireRole('KITCHEN', 'NGO', 'ADMIN'),
  notificationController.markAllAsRead
);

router.patch(
  '/:id/read',
  auth,
  requireRole('KITCHEN', 'NGO', 'ADMIN'),
  validate.params(idParamSchema),
  notificationController.markAsRead
);

module.exports = router;
