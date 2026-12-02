/**
 * Formats an ISO timestamp into a concise readable date and time (e.g., "02 Dec, 01:30 PM").
 */
export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Formats an ISO timestamp into a date-only string (e.g., "15 Jan 2026").
 */
export function formatDateOnly(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Formats a relative timestamp (e.g. "Just now", "24m ago", "2h ago", "1d ago").
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return '';
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

/**
 * Computes remaining countdown info for an upcoming pickup deadline.
 */
export function getDeadlineCountdown(deadlineIso, nowMs = Date.now()) {
  if (!deadlineIso) {
    return { label: '—', remainingMs: 0, isExpired: true, urgency: 'normal' };
  }

  const remainingMs = new Date(deadlineIso).getTime() - nowMs;
  if (remainingMs <= 0) {
    return { label: 'Expired', remainingMs: 0, isExpired: true, urgency: 'expired' };
  }

  const totalSeconds = Math.floor(remainingMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  let label;
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    const remHours = hours % 24;
    label = `${days}d ${remHours}h left`;
  } else if (hours > 0) {
    label = `${hours}h ${String(minutes).padStart(2, '0')}m left`;
  } else {
    label = `${minutes}m ${String(seconds).padStart(2, '0')}s left`;
  }

  const urgency =
    remainingMs <= 60 * 60 * 1000
      ? 'critical'
      : remainingMs <= 2 * 60 * 60 * 1000
        ? 'warning'
        : 'normal';

  return { label, remainingMs, isExpired: false, urgency };
}

/**
 * Formats a Date or ISO timestamp for <input type="datetime-local" />.
 */
export function toDateTimeLocalValue(dateOrIso) {
  const date = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
