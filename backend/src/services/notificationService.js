const { supabase } = require('../config/supabase');
const { createHttpError } = require('../utils/httpError');

/**
 * Inserts one notification row for every NGO profile using a single bulk insert.
 * Logs errors without throwing so listing creation is never blocked.
 */
async function notifyAllNgos(listing) {
  try {
    const { data: ngos, error: fetchError } = await supabase
      .from('profiles')
      .select('id')
      .eq('role', 'NGO');

    if (fetchError) {
      console.error('Failed to fetch NGOs for notification:', fetchError.message);
      return;
    }

    if (!ngos || ngos.length === 0) {
      return;
    }

    const message = `New surplus food: ${listing.quantity} x ${listing.food_type} at ${listing.pickup_location}, pick up before ${listing.safe_until}`;
    const rows = ngos.map((ngo) => ({
      user_id: ngo.id,
      listing_id: listing.id,
      message,
    }));

    const { error: insertError } = await supabase.from('notifications').insert(rows);
    if (insertError) {
      console.error('Failed to insert NGO notifications:', insertError.message);
    }
  } catch (err) {
    console.error('Unexpected error in notifyAllNgos:', err.message);
  }
}

/**
 * Inserts a notification row for the kitchen when an NGO claims their listing.
 * Logs errors without throwing so claim requests are never blocked.
 */
async function notifyKitchenOfClaim(listing, ngoName) {
  try {
    const message = `${ngoName || 'An NGO'} claimed your listing: ${listing.food_type}`;
    const { error } = await supabase.from('notifications').insert({
      user_id: listing.kitchen_id,
      listing_id: listing.id,
      message,
    });

    if (error) {
      console.error('Failed to insert kitchen claim notification:', error.message);
    }
  } catch (err) {
    console.error('Unexpected error in notifyKitchenOfClaim:', err.message);
  }
}

/**
 * Fetches notifications for the given user, newest first, with optional unread filter.
 */
async function getUserNotifications(userId, unreadOnly) {
  let query = supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(50);

  if (unreadOnly === true) {
    query = query.eq('is_read', false);
  } else if (unreadOnly === false) {
    query = query.eq('is_read', true);
  }

  const { data, error } = await query;
  if (error) {
    throw createHttpError(500, error.message || 'Failed to fetch notifications');
  }

  return data;
}

/**
 * Marks a single notification as read if owned by the user. Returns null if not found/not owned.
 */
async function markAsRead(notificationId, userId) {
  const { data, error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notificationId)
    .eq('user_id', userId)
    .select('*')
    .maybeSingle();

  if (error) {
    throw createHttpError(500, error.message || 'Failed to update notification');
  }

  return data;
}

/**
 * Marks all unread notifications for the user as read.
 */
async function markAllAsRead(userId) {
  const { data, error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', userId)
    .eq('is_read', false)
    .select('id');

  if (error) {
    throw createHttpError(500, error.message || 'Failed to mark notifications as read');
  }

  return data.length;
}

module.exports = {
  notifyAllNgos,
  notifyKitchenOfClaim,
  getUserNotifications,
  markAsRead,
  markAllAsRead,
};
