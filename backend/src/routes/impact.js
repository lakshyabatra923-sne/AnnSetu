const express = require('express');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const impactController = require('../controllers/impactController');

const router = express.Router();

router.get('/', auth, requireRole('KITCHEN', 'NGO', 'ADMIN'), impactController.getImpact);

module.exports = router;
