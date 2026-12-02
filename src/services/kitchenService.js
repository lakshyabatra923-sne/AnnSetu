import {
  DONATION_STATUSES,
  ESTIMATED_KG_PER_MEAL,
  INITIAL_KITCHEN_DONATIONS,
  INITIAL_KITCHEN_NOTIFICATIONS,
  INITIAL_KITCHEN_PROFILE,
} from '../data/kitchenMockData';

const KITCHEN_API_URL =
  import.meta.env.VITE_KITCHEN_API_URL?.trim() ||
  import.meta.env.VITE_AUTH_API_URL?.trim() ||
  '';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

let externalKitchenAdapter = null;

// In-memory demo state (isolated per session, never stores passwords or credentials).
let demoProfileStore = { ...INITIAL_KITCHEN_PROFILE };
let demoDonationsStore = INITIAL_KITCHEN_DONATIONS.map((item) => ({ ...item }));
let demoNotificationsStore = INITIAL_KITCHEN_NOTIFICATIONS.map((item) => ({
  ...item,
}));

/**
 * Typed service error for clean UI feedback across Kitchen pages.
 */
export class KitchenServiceError extends Error {
  constructor(message, code = 'KITCHEN_ERROR', details = null) {
    super(message);
    this.name = 'KitchenServiceError';
    this.code = code;
    this.details = details;
  }
}

/**
 * Allows backend developers to attach a Supabase / Express adapter without
 * modifying any Kitchen UI components.
 *
 * Expected adapter methods:
 * - fetchProfile(kitchenId)
 * - updateProfile(kitchenId, updates)
 * - fetchDonations(kitchenId)
 * - createDonation(kitchenId, payload)
 * - updateDonation(kitchenId, donationId, updates)
 * - cancelDonation(kitchenId, donationId, reason)
 * - fetchNotifications(kitchenId)
 * - markNotificationRead(kitchenId, notificationId)
 * - markAllNotificationsRead(kitchenId)
 * - subscribeNotifications(kitchenId, callback) => unsubscribeFn
 * - uploadFoodImage(file, kitchenId) => { imageUrl }
 */
export function registerKitchenAdapter(adapter) {
  externalKitchenAdapter = adapter;
}

export function isKitchenBackendConnected() {
  return Boolean(externalKitchenAdapter || KITCHEN_API_URL);
}

/**
 * Computes expired state dynamically for demo donations whose deadline passed.
 */
function syncExpiredDemoDonations() {
  const nowMs = Date.now();
  demoDonationsStore = demoDonationsStore.map((donation) => {
    if (
      donation.status === DONATION_STATUSES.AVAILABLE &&
      new Date(donation.pickupDeadline).getTime() <= nowMs
    ) {
      return {
        ...donation,
        status: DONATION_STATUSES.EXPIRED,
        timeline: [
          ...(donation.timeline || []),
          {
            status: DONATION_STATUSES.EXPIRED,
            label: 'Pickup Deadline Passed',
            timestamp: donation.pickupDeadline,
            note: 'Automatically marked expired after pickup window elapsed',
          },
        ],
      };
    }
    return donation;
  });
}

function getDemoDonationsForKitchen(kitchenId) {
  syncExpiredDemoDonations();
  return demoDonationsStore
    .filter((item) => item.kitchenId === kitchenId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${KITCHEN_API_URL.replace(/\/$/, '')}${path}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new KitchenServiceError(
      'Unable to reach the Kitchen API server. Please check your connection.',
      'NETWORK_ERROR'
    );
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new KitchenServiceError(
      payload?.message || 'Kitchen service request failed.',
      payload?.code || 'API_ERROR'
    );
  }
  return payload;
}

export async function fetchKitchenProfile(kitchenId) {
  if (externalKitchenAdapter?.fetchProfile) {
    return externalKitchenAdapter.fetchProfile(kitchenId);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(`/kitchens/${encodeURIComponent(kitchenId)}/profile`);
  }

  await new Promise((resolve) => setTimeout(resolve, 180));
  return { ...demoProfileStore };
}

export async function updateKitchenProfile(kitchenId, updates) {
  // Strip read-only identity/verification fields on the client as well;
  // backend RLS / API must enforce immutability authoritatively.
  const {
    userId: _userId,
    role: _role,
    isVerified: _isVerified,
    createdAt: _createdAt,
    kitchenId: _kitchenId,
    ...editableFields
  } = updates;

  if (externalKitchenAdapter?.updateProfile) {
    return externalKitchenAdapter.updateProfile(kitchenId, editableFields);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(`/kitchens/${encodeURIComponent(kitchenId)}/profile`, {
      method: 'PATCH',
      body: JSON.stringify(editableFields),
    });
  }

  await new Promise((resolve) => setTimeout(resolve, 280));
  demoProfileStore = {
    ...demoProfileStore,
    ...editableFields,
  };
  return { ...demoProfileStore };
}

export async function fetchKitchenDonations(kitchenId) {
  if (externalKitchenAdapter?.fetchDonations) {
    return externalKitchenAdapter.fetchDonations(kitchenId);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(`/kitchens/${encodeURIComponent(kitchenId)}/donations`);
  }

  await new Promise((resolve) => setTimeout(resolve, 220));
  return getDemoDonationsForKitchen(kitchenId);
}

export async function createDonation(kitchenId, payload) {
  if (externalKitchenAdapter?.createDonation) {
    return externalKitchenAdapter.createDonation(kitchenId, payload);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(`/kitchens/${encodeURIComponent(kitchenId)}/donations`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  await new Promise((resolve) => setTimeout(resolve, 350));

  const createdAt = new Date().toISOString();
  const nextNumber = 109 + demoDonationsStore.length;
  const newDonation = {
    id: `DON-2026-${nextNumber}`,
    kitchenId,
    foodTitle: payload.foodTitle.trim(),
    category: payload.category,
    description: payload.description.trim(),
    quantity: Number(payload.quantity),
    quantityLabel: payload.quantityLabel,
    preparedAt: payload.preparedAt,
    pickupDeadline: payload.pickupDeadline,
    storageInfo: payload.storageInfo.trim(),
    pickupAddress: payload.pickupAddress.trim(),
    contactPerson: payload.contactPerson.trim(),
    contactPhone: payload.contactPhone.trim(),
    pickupInstructions: payload.pickupInstructions?.trim() || '',
    allergenInfo: payload.allergenInfo?.trim() || '',
    imageUrl: payload.imageUrl || '/images/hero-indian-meals.jpg',
    status: DONATION_STATUSES.AVAILABLE,
    createdAt,
    assignedNgo: null,
    safetyDeclarations: { ...payload.safetyDeclarations },
    timeline: [
      {
        status: 'posted',
        label: 'Donation Posted',
        timestamp: createdAt,
        note: `Listed ${payload.quantity} ${payload.quantityLabel} by ${payload.contactPerson.trim()}`,
      },
      {
        status: DONATION_STATUSES.AVAILABLE,
        label: 'Marked Available',
        timestamp: createdAt,
        note: 'Published to verified NGOs (backend will dispatch NGO alerts)',
      },
    ],
  };

  demoDonationsStore = [newDonation, ...demoDonationsStore];
  // IMPORTANT: Do NOT add a notification for the Kitchen's own newly posted donation.
  // Verified NGO notifications are triggered server-side upon live backend integration.
  return newDonation;
}

export async function updateDonation(kitchenId, donationId, updates) {
  if (externalKitchenAdapter?.updateDonation) {
    return externalKitchenAdapter.updateDonation(kitchenId, donationId, updates);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(
      `/kitchens/${encodeURIComponent(kitchenId)}/donations/${encodeURIComponent(
        donationId
      )}`,
      {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 260));

  const target = demoDonationsStore.find((item) => item.id === donationId);
  if (!target || target.kitchenId !== kitchenId) {
    throw new KitchenServiceError(
      'Donation not found for this kitchen account.',
      'NOT_FOUND'
    );
  }
  if (target.status !== DONATION_STATUSES.AVAILABLE) {
    throw new KitchenServiceError(
      'Only available donations can be edited before an NGO claims them.',
      'EDIT_NOT_PERMITTED'
    );
  }

  const updated = {
    ...target,
    foodTitle: updates.foodTitle?.trim() || target.foodTitle,
    category: updates.category || target.category,
    description: updates.description?.trim() ?? target.description,
    quantity: Number(updates.quantity) || target.quantity,
    quantityLabel: updates.quantityLabel || target.quantityLabel,
    pickupDeadline: updates.pickupDeadline || target.pickupDeadline,
    storageInfo: updates.storageInfo?.trim() || target.storageInfo,
    pickupAddress: updates.pickupAddress?.trim() || target.pickupAddress,
    pickupInstructions:
      updates.pickupInstructions?.trim() ?? target.pickupInstructions,
  };

  demoDonationsStore = demoDonationsStore.map((item) =>
    item.id === donationId ? updated : item
  );
  return updated;
}

export async function cancelDonation(kitchenId, donationId, reason = '') {
  if (externalKitchenAdapter?.cancelDonation) {
    return externalKitchenAdapter.cancelDonation(kitchenId, donationId, reason);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(
      `/kitchens/${encodeURIComponent(kitchenId)}/donations/${encodeURIComponent(
        donationId
      )}/cancel`,
      {
        method: 'POST',
        body: JSON.stringify({ reason }),
      }
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 280));

  const target = demoDonationsStore.find((item) => item.id === donationId);
  if (!target || target.kitchenId !== kitchenId) {
    throw new KitchenServiceError(
      'Donation not found for this kitchen account.',
      'NOT_FOUND'
    );
  }

  if (
    target.status !== DONATION_STATUSES.AVAILABLE &&
    target.status !== DONATION_STATUSES.CLAIMED
  ) {
    throw new KitchenServiceError(
      `Donations with status "${target.status}" cannot be cancelled.`,
      'CANCEL_NOT_PERMITTED'
    );
  }

  const cancelledAt = new Date().toISOString();
  const updated = {
    ...target,
    status: DONATION_STATUSES.CANCELLED,
    cancellationReason: reason?.trim() || 'Cancelled by Kitchen Admin',
    timeline: [
      ...(target.timeline || []),
      {
        status: DONATION_STATUSES.CANCELLED,
        label: 'Donation Cancelled',
        timestamp: cancelledAt,
        note: reason?.trim() || 'Cancelled by Kitchen Admin',
      },
    ],
  };

  demoDonationsStore = demoDonationsStore.map((item) =>
    item.id === donationId ? updated : item
  );
  return updated;
}

/**
 * Validates and uploads a food photograph (to Supabase Storage / backend when configured,
 * or converts to a local preview Data URL in demo mode).
 */
export async function uploadFoodImage(file, kitchenId) {
  if (!file) {
    throw new KitchenServiceError('No image file selected.', 'INVALID_FILE');
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new KitchenServiceError(
      'Please upload a JPG, PNG, or WEBP image file.',
      'UNSUPPORTED_FILE_TYPE'
    );
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new KitchenServiceError(
      'Image size must be 5 MB or smaller.',
      'FILE_TOO_LARGE'
    );
  }

  if (externalKitchenAdapter?.uploadFoodImage) {
    return externalKitchenAdapter.uploadFoodImage(file, kitchenId);
  }

  if (KITCHEN_API_URL) {
    const formData = new window.FormData();
    formData.append('image', file);
    const response = await fetch(
      `${KITCHEN_API_URL.replace(/\/$/, '')}/kitchens/${encodeURIComponent(
        kitchenId
      )}/upload-image`,
      {
        method: 'POST',
        credentials: 'include',
        body: formData,
      }
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new KitchenServiceError(
        payload?.message || 'Failed to upload food image.',
        'UPLOAD_ERROR'
      );
    }
    return payload;
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new window.FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () =>
      reject(new KitchenServiceError('Unable to read image file.', 'READ_ERROR'));
    reader.readAsDataURL(file);
  });

  return { imageUrl: dataUrl };
}

export async function fetchKitchenNotifications(kitchenId) {
  if (externalKitchenAdapter?.fetchNotifications) {
    return externalKitchenAdapter.fetchNotifications(kitchenId);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(`/kitchens/${encodeURIComponent(kitchenId)}/notifications`);
  }

  await new Promise((resolve) => setTimeout(resolve, 160));
  return demoNotificationsStore
    .filter((item) => item.kitchenId === kitchenId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function markNotificationAsRead(kitchenId, notificationId) {
  if (externalKitchenAdapter?.markNotificationRead) {
    return externalKitchenAdapter.markNotificationRead(kitchenId, notificationId);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(
      `/kitchens/${encodeURIComponent(kitchenId)}/notifications/${encodeURIComponent(
        notificationId
      )}/read`,
      { method: 'PATCH' }
    );
  }

  demoNotificationsStore = demoNotificationsStore.map((item) =>
    item.id === notificationId && item.kitchenId === kitchenId
      ? { ...item, read: true }
      : item
  );
  return true;
}

export async function markAllNotificationsAsRead(kitchenId) {
  if (externalKitchenAdapter?.markAllNotificationsRead) {
    return externalKitchenAdapter.markAllNotificationsRead(kitchenId);
  }
  if (KITCHEN_API_URL) {
    return apiRequest(
      `/kitchens/${encodeURIComponent(kitchenId)}/notifications/read-all`,
      { method: 'PATCH' }
    );
  }

  demoNotificationsStore = demoNotificationsStore.map((item) =>
    item.kitchenId === kitchenId ? { ...item, read: true } : item
  );
  return true;
}

/**
 * Subscribes to real-time notification events (e.g. Supabase Realtime channel)
 * when backend adapter is connected; returns a clean unsubscribe callback.
 */
export function subscribeToKitchenNotifications(kitchenId, onNotification) {
  if (externalKitchenAdapter?.subscribeNotifications) {
    return externalKitchenAdapter.subscribeNotifications(kitchenId, onNotification);
  }
  return () => {};
}

/**
 * Dynamically calculates Kitchen dashboard counts, impact metrics (strictly from
 * collected donations), and chart series from the current donations array.
 */
export function computeKitchenAnalytics(donations = []) {
  const counts = {
    total: donations.length,
    available: 0,
    claimed: 0,
    collected: 0,
    cancelled: 0,
    expired: 0,
  };

  for (const donation of donations) {
    if (counts[donation.status] !== undefined) {
      counts[donation.status] += 1;
    }
  }

  // Impact is calculated strictly from completed ("collected") donations.
  const collectedDonations = donations.filter(
    (item) => item.status === DONATION_STATUSES.COLLECTED
  );

  const mealsRedistributed = collectedDonations.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const estimatedWasteKg = Number(
    (mealsRedistributed * ESTIMATED_KG_PER_MEAL).toFixed(1)
  );

  const uniqueNgoIds = new Set(
    collectedDonations
      .map((item) => item.assignedNgo?.id || item.assignedNgo?.name)
      .filter(Boolean)
  );

  const completionRate =
    counts.total > 0 ? Math.round((counts.collected / counts.total) * 100) : 0;

  // Weekly activity bar chart (last 7 days)
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyActivity = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let offset = 6; offset >= 0; offset -= 1) {
    const dayDate = new Date(today);
    dayDate.setDate(today.getDate() - offset);
    const nextDay = new Date(dayDate);
    nextDay.setDate(dayDate.getDate() + 1);

    const matching = donations.filter((item) => {
      const created = new Date(item.createdAt);
      return created >= dayDate && created < nextDay;
    });

    weeklyActivity.push({
      label: dayNames[dayDate.getDay()],
      donations: matching.length,
      meals: matching.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
    });
  }

  // Monthly activity bar chart (last 4 weeks)
  const monthlyActivity = [];
  for (let weekIdx = 3; weekIdx >= 0; weekIdx -= 1) {
    const start = new Date(today);
    start.setDate(today.getDate() - (weekIdx + 1) * 7 + 1);
    const end = new Date(today);
    end.setDate(today.getDate() - weekIdx * 7 + 1);

    const matching = donations.filter((item) => {
      const created = new Date(item.createdAt);
      return created >= start && created < end;
    });

    monthlyActivity.push({
      label: `Week ${4 - weekIdx}`,
      donations: matching.length,
      meals: matching.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
    });
  }

  const statusDistribution = [
    { name: 'Available', key: DONATION_STATUSES.AVAILABLE, value: counts.available, color: '#16A34A' },
    { name: 'Claimed', key: DONATION_STATUSES.CLAIMED, value: counts.claimed, color: '#2563EB' },
    { name: 'Collected', key: DONATION_STATUSES.COLLECTED, value: counts.collected, color: '#0D9488' },
    { name: 'Cancelled', key: DONATION_STATUSES.CANCELLED, value: counts.cancelled, color: '#DC2626' },
    { name: 'Expired', key: DONATION_STATUSES.EXPIRED, value: counts.expired, color: '#6B7280' },
  ].filter((entry) => entry.value > 0);

  return {
    counts,
    impact: {
      mealsRedistributed,
      estimatedWasteKg,
      ngosSupported: uniqueNgoIds.size,
      completionRate,
    },
    weeklyActivity,
    monthlyActivity,
    statusDistribution,
  };
}
