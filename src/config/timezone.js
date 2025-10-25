import moment from 'moment-timezone';

// Set the default timezone for your server/application
// Common timezones for Pakistan/India region:
// 'Asia/Karachi' - Pakistan Standard Time (PKT)
// 'Asia/Kolkata' - India Standard Time (IST)
// 'Asia/Dhaka' - Bangladesh Standard Time (BST)
// 'UTC' - Universal Coordinated Time

const SERVER_TIMEZONE = 'Asia/Karachi'; // Change this to your desired timezone

// Configure moment to use the server timezone by default
moment.tz.setDefault(SERVER_TIMEZONE);

// Helper functions for consistent timezone handling
export const timezoneUtils = {
  // Get current time in server timezone
  getCurrentTime: () => moment().tz(SERVER_TIMEZONE),
  
  // Convert any date to server timezone
  toServerTimezone: (date) => {
    if (!date) return null;
    
    // Handle different date formats
    if (date instanceof Date) {
      return moment(date).tz(SERVER_TIMEZONE);
    }
    
    if (date && typeof date.toDate === 'function') {
      // Firestore Timestamp
      return moment(date.toDate()).tz(SERVER_TIMEZONE);
    }
    
    if (typeof date === 'string') {
      return moment(date).tz(SERVER_TIMEZONE);
    }
    
    return moment(date).tz(SERVER_TIMEZONE);
  },
  
  // Format date in server timezone
  formatInServerTimezone: (date, format = 'YYYY-MM-DD HH:mm:ss') => {
    const serverDate = timezoneUtils.toServerTimezone(date);
    return serverDate ? serverDate.format(format) : 'Invalid Date';
  },
  
  // Create a date in server timezone
  createDate: (year, month, day, hour = 0, minute = 0, second = 0) => {
    return moment.tz([year, month - 1, day, hour, minute, second], SERVER_TIMEZONE);
  },
  
  // Parse date string in server timezone
  parseDate: (dateString, format = 'YYYY-MM-DD HH:mm:ss') => {
    return moment.tz(dateString, format, SERVER_TIMEZONE);
  },
  
  // Get start of day in server timezone
  startOfDay: (date) => {
    const serverDate = timezoneUtils.toServerTimezone(date);
    return serverDate ? serverDate.startOf('day') : null;
  },
  
  // Get end of day in server timezone
  endOfDay: (date) => {
    const serverDate = timezoneUtils.toServerTimezone(date);
    return serverDate ? serverDate.endOf('day') : null;
  },
  
  // Convert to Firestore Timestamp in server timezone
  toFirestoreTimestamp: (date) => {
    const serverDate = timezoneUtils.toServerTimezone(date);
    return serverDate ? serverDate.toDate() : null;
  },
  
  // Get timezone info
  getTimezone: () => SERVER_TIMEZONE,
  
  // Get timezone offset
  getTimezoneOffset: () => moment().tz(SERVER_TIMEZONE).format('Z'),
  
  // Get timezone name
  getTimezoneName: () => moment().tz(SERVER_TIMEZONE).format('z'),
};

// Export the configured moment instance
export const serverMoment = moment;

// Export the timezone constant
export const SERVER_TIMEZONE_CONSTANT = SERVER_TIMEZONE;

// Override the global moment to use server timezone
// This ensures all moment operations use the server timezone by default
window.moment = moment;

export default timezoneUtils;
