const express = require('express');
const { z } = require('zod');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const listingsController = require('../controllers/listingsController');

const router = express.Router();

const adminListingsQuerySchema = z.object({
  status: z.enum(['AVAILABLE', 'CLAIMED', 'COLLECTED', 'EXPIRED']).optional(),
});

router.get(
  '/listings',
  auth,
  requireRole('ADMIN'),
  validate.query(adminListingsQuerySchema),
  listingsController.getAdminListings
);

module.exports = router;
