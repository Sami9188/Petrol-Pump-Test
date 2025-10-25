import { timezoneUtils, serverMoment } from '../config/timezone.js';
import { Timestamp } from 'firebase/firestore';

/**
 * Date utility functions that work with server timezone
 */

// Safe date formatting that handles various input types
export const formatDate = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  return timezoneUtils.formatInServerTimezone(date, format);
};

// Format date for display (short format)
export const formatDateForDisplay = (date) => {
  return timezoneUtils.formatInServerTimezone(date, 'YYYY-MM-DD');
};

// Format date and time for display
export const formatDateTimeForDisplay = (date) => {
  return timezoneUtils.formatInServerTimezone(date, 'YYYY-MM-DD HH:mm');
};

// Format time only
export const formatTimeForDisplay = (date) => {
  return timezoneUtils.formatInServerTimezone(date, 'HH:mm:ss');
};

// Get current date in server timezone
export const getCurrentDate = () => {
  return timezoneUtils.getCurrentTime();
};

// Create a date in server timezone
export const createServerDate = (year, month, day, hour = 0, minute = 0, second = 0) => {
  return timezoneUtils.createDate(year, month, day, hour, minute, second);
};

// Convert to Firestore Timestamp in server timezone
export const toFirestoreTimestamp = (date) => {
  const serverDate = timezoneUtils.toFirestoreTimestamp(date);
  return serverDate ? Timestamp.fromDate(serverDate) : null;
};

// Parse date string in server timezone
export const parseServerDate = (dateString, format = 'YYYY-MM-DD HH:mm:ss') => {
  return timezoneUtils.parseDate(dateString, format);
};

// Get start of day in server timezone
export const getStartOfDay = (date) => {
  return timezoneUtils.startOfDay(date);
};

// Get end of day in server timezone
export const getEndOfDay = (date) => {
  return timezoneUtils.endOfDay(date);
};

// Check if date is today in server timezone
export const isToday = (date) => {
  const serverDate = timezoneUtils.toServerTimezone(date);
  const today = timezoneUtils.getCurrentTime();
  return serverDate ? serverDate.isSame(today, 'day') : false;
};

// Check if date is yesterday in server timezone
export const isYesterday = (date) => {
  const serverDate = timezoneUtils.toServerTimezone(date);
  const yesterday = timezoneUtils.getCurrentTime().subtract(1, 'day');
  return serverDate ? serverDate.isSame(yesterday, 'day') : false;
};

// Get relative time (e.g., "2 hours ago") in server timezone
export const getRelativeTime = (date) => {
  const serverDate = timezoneUtils.toServerTimezone(date);
  return serverDate ? serverDate.fromNow() : 'Invalid Date';
};

// Format date for datetime-local input
export const formatForDateTimeLocal = (date) => {
  const serverDate = timezoneUtils.toServerTimezone(date);
  return serverDate ? serverDate.format('YYYY-MM-DDTHH:mm') : '';
};

// Format date for date input
export const formatForDateInput = (date) => {
  const serverDate = timezoneUtils.toServerTimezone(date);
  return serverDate ? serverDate.format('YYYY-MM-DD') : '';
};

// Get timezone info
export const getTimezoneInfo = () => {
  return {
    timezone: timezoneUtils.getTimezone(),
    offset: timezoneUtils.getTimezoneOffset(),
    name: timezoneUtils.getTimezoneName(),
  };
};

// Legacy compatibility function for existing code
export const safeFormatDate = (dateValue, format = 'YYYY-MM-DD HH:mm') => {
  if (!dateValue) {
    return 'N/A';
  }
  
  try {
    const serverDate = timezoneUtils.toServerTimezone(dateValue);
    return serverDate ? serverDate.format(format) : 'Invalid Date';
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid Date';
  }
};

// Export the server moment instance for direct use
export { serverMoment as moment };

export default {
  formatDate,
  formatDateForDisplay,
  formatDateTimeForDisplay,
  formatTimeForDisplay,
  getCurrentDate,
  createServerDate,
  toFirestoreTimestamp,
  parseServerDate,
  getStartOfDay,
  getEndOfDay,
  isToday,
  isYesterday,
  getRelativeTime,
  formatForDateTimeLocal,
  formatForDateInput,
  getTimezoneInfo,
  safeFormatDate,
};
