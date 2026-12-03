const { supabase } = require('../config/supabase');
const { createHttpError } = require('../utils/httpError');

/**
 * Computes impact and status counts scoped by the caller's role.
 */
async function getImpactMetrics(user) {
  let query = supabase.from('listings').select('status, quantity');

  if (user.role === 'KITCHEN') {
    query = query.eq('kitchen_id', user.id);
  } else if (user.role === 'NGO') {
    query = query.eq('claimed_by', user.id);
  }

  const { data: listings, error } = await query;
  if (error) {
    throw createHttpError(500, error.message || 'Failed to compute impact metrics');
  }

  let mealsSaved = 0;
  let completedDonations = 0;
  let activeListings = 0;
  let claimedPending = 0;

  for (const row of listings) {
    if (row.status === 'COLLECTED') {
      mealsSaved += row.quantity;
      completedDonations += 1;
    } else if (row.status === 'AVAILABLE') {
      activeListings += 1;
    } else if (row.status === 'CLAIMED') {
      claimedPending += 1;
    }
  }

  return {
    meals_saved: mealsSaved,
    completed_donations: completedDonations,
    active_listings: activeListings,
    claimed_pending: claimedPending,
  };
}

module.exports = {
  getImpactMetrics,
};
