const listingsService = require('../services/listingsService');

async function createListing(req, res, next) {
  try {
    const listing = await listingsService.createListing(req.user.id, req.body);
    return res.status(201).json({ listing });
  } catch (err) {
    return next(err);
  }
}

async function getListings(req, res, next) {
  try {
    const listings = await listingsService.getListings(req.user.role, req.query.status);
    return res.status(200).json({ listings });
  } catch (err) {
    return next(err);
  }
}

async function getListingById(req, res, next) {
  try {
    const listing = await listingsService.getListingById(req.params.id, req.user);
    return res.status(200).json({ listing });
  } catch (err) {
    return next(err);
  }
}

async function getKitchenListings(req, res, next) {
  try {
    const listings = await listingsService.getKitchenListings(req.user.id);
    return res.status(200).json({ listings });
  } catch (err) {
    return next(err);
  }
}

async function claimListing(req, res, next) {
  try {
    const listing = await listingsService.claimListing(req.params.id, req.user.id, req.user.name);
    return res.status(200).json({ listing });
  } catch (err) {
    return next(err);
  }
}

async function collectListing(req, res, next) {
  try {
    const listing = await listingsService.collectListing(req.params.id, req.user.id);
    return res.status(200).json({ listing });
  } catch (err) {
    return next(err);
  }
}

async function getNgoClaims(req, res, next) {
  try {
    const listings = await listingsService.getNgoClaims(req.user.id);
    return res.status(200).json({ listings });
  } catch (err) {
    return next(err);
  }
}

async function getAdminListings(req, res, next) {
  try {
    const listings = await listingsService.getAdminListings(req.query.status);
    return res.status(200).json({ listings });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createListing,
  getListings,
  getListingById,
  getKitchenListings,
  claimListing,
  collectListing,
  getNgoClaims,
  getAdminListings,
};
