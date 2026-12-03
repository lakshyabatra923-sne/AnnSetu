const { supabase } = require('../config/supabase');
const { createHttpError } = require('../utils/httpError');
const notificationService = require('./notificationService');

const LISTING_WITH_KITCHEN_SELECT = '*, kitchen:profiles!kitchen_id(name, address)';
const ADMIN_LISTING_SELECT = '*, kitchen:profiles!kitchen_id(name), ngo:profiles!claimed_by(name)';

/**
 * Executes an atomic listing RPC and fetches the updated listing with kitchen info.
 */
async function runListingRpc({ rpcName, listingId, ngoId, failureStatus, failureMessage }) {
  const { data, error } = await supabase.rpc(rpcName, {
    p_listing: listingId,
    p_ngo: ngoId,
  });

  if (error) {
    throw createHttpError(500, error.message || `Failed to execute ${rpcName}`);
  }

  if (!data) {
    throw createHttpError(failureStatus, failureMessage);
  }

  const { data: listing, error: fetchError } = await supabase
    .from('listings')
    .select(LISTING_WITH_KITCHEN_SELECT)
    .eq('id', listingId)
    .single();

  if (fetchError) {
    throw createHttpError(500, fetchError.message || 'Failed to load updated listing');
  }

  return listing;
}

/**
 * Creates a new surplus food listing owned by the authenticated kitchen.
 */
async function createListing(kitchenId, payload) {
  const {
    food_type,
    quantity,
    cooked_at,
    safe_until,
    pickup_location,
    lat,
    lng,
    details,
    checklist_confirmed,
  } = payload;

  const { data: listing, error } = await supabase
    .from('listings')
    .insert({
      kitchen_id: kitchenId,
      food_type,
      quantity,
      cooked_at: cooked_at ?? new Date().toISOString(),
      safe_until,
      pickup_location,
      lat: lat ?? null,
      lng: lng ?? null,
      details: details ?? null,
      checklist_confirmed,
    })
    .select('*')
    .single();

  if (error) {
    throw createHttpError(500, error.message || 'Failed to create listing');
  }

  await notificationService.notifyAllNgos(listing);

  return listing;
}

/**
 * Fetches listings for NGOs (AVAILABLE & unexpired only) or ADMINs (any status filter).
 */
async function getListings(userRole, statusFilter) {
  const isAdmin = userRole === 'ADMIN';

  if (!isAdmin && statusFilter && statusFilter !== 'AVAILABLE') {
    throw createHttpError(403, 'Forbidden: only ADMIN can filter non-AVAILABLE statuses');
  }

  let query = supabase.from('listings').select(LISTING_WITH_KITCHEN_SELECT);

  if (isAdmin && statusFilter === 'ALL') {
    // No status filter applied when ADMIN requests ALL.
  } else if (statusFilter && statusFilter !== 'AVAILABLE') {
    query = query.eq('status', statusFilter);
  } else {
    query = query.eq('status', 'AVAILABLE').gt('safe_until', new Date().toISOString());
  }

  const { data, error } = await query.order('safe_until', { ascending: true });

  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch listings');
  }

  return data;
}

/**
 * Fetches a single listing by ID, enforcing ownership for KITCHEN users.
 */
async function getListingById(id, user) {
  const { data: listing, error } = await supabase
    .from('listings')
    .select(LISTING_WITH_KITCHEN_SELECT)
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch listing');
  }

  if (!listing) {
    throw createHttpError(404, 'Listing not found');
  }

  if (user.role === 'KITCHEN' && listing.kitchen_id !== user.id) {
    throw createHttpError(403, 'Forbidden: you do not own this listing');
  }

  return listing;
}

/**
 * Fetches all listings created by the given kitchen, newest first.
 */
async function getKitchenListings(kitchenId) {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('kitchen_id', kitchenId)
    .order('created_at', { ascending: false });

  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch kitchen listings');
  }

  return data;
}

/**
 * Atomically claims an AVAILABLE unexpired listing for an NGO.
 */
async function claimListing(listingId, ngoId, ngoName) {
  const listing = await runListingRpc({
    rpcName: 'claim_listing',
    listingId,
    ngoId,
    failureStatus: 409,
    failureMessage: 'Already claimed or expired',
  });

  await notificationService.notifyKitchenOfClaim(listing, ngoName);

  return listing;
}

/**
 * Atomically marks a CLAIMED listing as COLLECTED by the claiming NGO.
 */
async function collectListing(listingId, ngoId) {
  return runListingRpc({
    rpcName: 'collect_listing',
    listingId,
    ngoId,
    failureStatus: 403,
    failureMessage: 'Not your claim or not in CLAIMED state',
  });
}

/**
 * Fetches all listings claimed by the given NGO, newest first.
 */
async function getNgoClaims(ngoId) {
  const { data, error } = await supabase
    .from('listings')
    .select(LISTING_WITH_KITCHEN_SELECT)
    .eq('claimed_by', ngoId)
    .order('claimed_at', { ascending: false });

  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch NGO claims');
  }

  return data;
}

/**
 * Fetches all listings across the platform with kitchen and NGO names, newest first.
 */
async function getAdminListings(statusFilter) {
  let query = supabase.from('listings').select(ADMIN_LISTING_SELECT);

  if (statusFilter) {
    query = query.eq('status', statusFilter);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch admin listings');
  }

  return data;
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
