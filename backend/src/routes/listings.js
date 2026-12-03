const express = require('express');
const { z } = require('zod');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const listingsController = require('../controllers/listingsController');

const router = express.Router();

const idParamSchema = z.object({
  id: z.string().uuid(),
});

const listQuerySchema = z.object({
  status: z.enum(['AVAILABLE', 'CLAIMED', 'COLLECTED', 'EXPIRED', 'ALL']).optional(),
});

const createListingSchema = z
  .object({
    food_type: z.string().trim().min(1),
    quantity: z.number().int().positive(),
    cooked_at: z.string().datetime({ offset: true }).optional(),
    safe_until: z.string().datetime({ offset: true }),
    pickup_location: z.string().trim().min(1),
    lat: z.number().min(-90).max(90).optional(),
    lng: z.number().min(-180).max(180).optional(),
    details: z.string().trim().optional(),
    checklist_confirmed: z.boolean().refine((val) => val === true, {
      message: 'checklist_confirmed must be true',
    }),
  })
  .superRefine((data, ctx) => {
    const now = Date.now();
    const safeUntilMs = new Date(data.safe_until).getTime();
    const cookedAtMs = data.cooked_at ? new Date(data.cooked_at).getTime() : now;

    if (safeUntilMs <= now) {
      ctx.addIssue({
        code: 'custom',
        path: ['safe_until'],
        message: 'safe_until must be in the future',
      });
    }

    if (safeUntilMs <= cookedAtMs) {
      ctx.addIssue({
        code: 'custom',
        path: ['safe_until'],
        message: 'safe_until must be after cooked_at',
      });
    }
  });

router.post(
  '/',
  auth,
  requireRole('KITCHEN'),
  validate(createListingSchema),
  listingsController.createListing
);

router.get(
  '/',
  auth,
  requireRole('NGO', 'ADMIN'),
  validate.query(listQuerySchema),
  listingsController.getListings
);

router.get(
  '/:id',
  auth,
  requireRole('NGO', 'ADMIN', 'KITCHEN'),
  validate.params(idParamSchema),
  listingsController.getListingById
);

router.post(
  '/:id/claim',
  auth,
  requireRole('NGO'),
  validate.params(idParamSchema),
  listingsController.claimListing
);

router.patch(
  '/:id/collect',
  auth,
  requireRole('NGO'),
  validate.params(idParamSchema),
  listingsController.collectListing
);

module.exports = router;
