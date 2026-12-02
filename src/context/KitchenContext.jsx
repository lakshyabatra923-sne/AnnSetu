import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  cancelDonation,
  computeKitchenAnalytics,
  createDonation,
  fetchKitchenDonations,
  fetchKitchenNotifications,
  fetchKitchenProfile,
  isKitchenBackendConnected,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  subscribeToKitchenNotifications,
  updateDonation,
  updateKitchenProfile,
} from '../services/kitchenService';

const KitchenContext = createContext(null);

/**
 * Provides synchronized Kitchen profile, donations, notifications, analytics,
 * and toast feedback across all Kitchen Portal pages.
 */
export function KitchenProvider({ session, children }) {
  const kitchenId = session?.user?.id || 'kitchen-annapurna-001';

  const [profile, setProfile] = useState(null);
  const [donations, setDonations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const nextToast = {
      id,
      type: toast.type || 'success',
      title: toast.title || '',
      message: toast.message || '',
    };
    setToasts((prev) => [...prev, nextToast]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const refreshKitchenData = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const [profileData, donationList, notificationList] = await Promise.all([
        fetchKitchenProfile(kitchenId),
        fetchKitchenDonations(kitchenId),
        fetchKitchenNotifications(kitchenId),
      ]);
      setProfile(profileData);
      setDonations(donationList);
      setNotifications(notificationList);
    } catch (err) {
      setError(err?.message || 'Failed to load Kitchen dashboard data.');
    } finally {
      setIsLoading(false);
    }
  }, [kitchenId]);

  useEffect(() => {
    refreshKitchenData();
  }, [refreshKitchenData]);

  useEffect(() => {
    const unsubscribe = subscribeToKitchenNotifications(kitchenId, (incoming) => {
      if (!incoming) return;
      setNotifications((prev) => [incoming, ...prev]);
      addToast({
        type: 'info',
        title: incoming.title || 'New Notification',
        message: incoming.message,
      });
    });
    return () => unsubscribe();
  }, [kitchenId, addToast]);

  const analytics = useMemo(
    () => computeKitchenAnalytics(donations),
    [donations]
  );

  const unreadNotificationCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const handleCreateDonation = useCallback(
    async (payload) => {
      const created = await createDonation(kitchenId, payload);
      const updatedList = await fetchKitchenDonations(kitchenId);
      setDonations(updatedList);
      addToast({
        type: 'success',
        title: 'Surplus Food Published',
        message: `${created.foodTitle} is now Available for verified NGOs.`,
      });
      return created;
    },
    [kitchenId, addToast]
  );

  const handleUpdateDonation = useCallback(
    async (donationId, updates) => {
      const updated = await updateDonation(kitchenId, donationId, updates);
      setDonations((prev) =>
        prev.map((item) => (item.id === donationId ? updated : item))
      );
      addToast({
        type: 'success',
        title: 'Donation Updated',
        message: `${updated.foodTitle} details have been saved.`,
      });
      return updated;
    },
    [kitchenId, addToast]
  );

  const handleCancelDonation = useCallback(
    async (donationId, reason) => {
      const updated = await cancelDonation(kitchenId, donationId, reason);
      setDonations((prev) =>
        prev.map((item) => (item.id === donationId ? updated : item))
      );
      addToast({
        type: 'info',
        title: 'Donation Cancelled',
        message: `${updated.foodTitle} has been marked as cancelled.`,
      });
      return updated;
    },
    [kitchenId, addToast]
  );

  const handleUpdateProfile = useCallback(
    async (updates) => {
      const updated = await updateKitchenProfile(kitchenId, updates);
      setProfile(updated);
      addToast({
        type: 'success',
        title: 'Profile Updated',
        message: 'Organization details saved successfully.',
      });
      return updated;
    },
    [kitchenId, addToast]
  );

  const handleMarkNotificationRead = useCallback(
    async (notificationId) => {
      await markNotificationAsRead(kitchenId, notificationId);
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === notificationId ? { ...item, read: true } : item
        )
      );
    },
    [kitchenId]
  );

  const handleMarkAllNotificationsRead = useCallback(async () => {
    await markAllNotificationsAsRead(kitchenId);
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, [kitchenId]);

  const value = {
    kitchenId,
    isDemoMode: Boolean(session?.isDemoMode || !isKitchenBackendConnected()),
    profile,
    donations,
    notifications,
    unreadNotificationCount,
    analytics,
    isLoading,
    error,
    toasts,
    addToast,
    dismissToast,
    refreshKitchenData,
    createDonation: handleCreateDonation,
    updateDonation: handleUpdateDonation,
    cancelDonation: handleCancelDonation,
    updateProfile: handleUpdateProfile,
    markNotificationRead: handleMarkNotificationRead,
    markAllNotificationsRead: handleMarkAllNotificationsRead,
  };

  return (
    <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>
  );
}

export function useKitchen() {
  const ctx = useContext(KitchenContext);
  if (!ctx) {
    throw new Error('useKitchen must be used inside KitchenProvider');
  }
  return ctx;
}
