const notificationService = require('../services/notificationService');

async function getNotifications(req, res, next) {
  try {
    const unreadOnly =
      req.query.unread === 'true' ? true : req.query.unread === 'false' ? false : undefined;
    const notifications = await notificationService.getUserNotifications(req.user.id, unreadOnly);
    return res.status(200).json({ notifications });
  } catch (err) {
    return next(err);
  }
}

async function markAsRead(req, res, next) {
  try {
    const notification = await notificationService.markAsRead(req.params.id, req.user.id);
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    return res.status(200).json({ notification });
  } catch (err) {
    return next(err);
  }
}

async function markAllAsRead(req, res, next) {
  try {
    const updatedCount = await notificationService.markAllAsRead(req.user.id);
    return res.status(200).json({ updated_count: updatedCount });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
};
