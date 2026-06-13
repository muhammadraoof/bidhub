/**
 * Format a number as currency (USD by default)
 */
export const formatCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);

/**
 * Format a date to a readable string
 */
export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));

/**
 * Truncate a string to a given length
 */
export const truncate = (str, length = 100) =>
  str.length > length ? `${str.slice(0, length)}…` : str;

/**
 * Generate a random ID
 */
export const generateId = () => Math.random().toString(36).slice(2, 11);
