const express = require('express');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const listingsController = require('../controllers/listingsController');

const router = express.Router();

router.get('/claims', auth, requireRole('NGO'), listingsController.getNgoClaims);

module.exports = router;
