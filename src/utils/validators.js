function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const d = new Date(dateStr);
  return d instanceof Date && !isNaN(d.getTime());
}

function isValidPriority(priority) {
  return ['Low', 'Medium', 'High'].includes(priority);
}

function isValidStatus(status) {
  return ['Pending', 'Completed'].includes(status);
}

// Returns YYYY-MM-DD regardless of whether the input is a Date object or a string
function formatDate(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().split('T')[0];
  return String(value).split('T')[0];
}

module.exports = { isValidEmail, isValidDate, isValidPriority, isValidStatus, formatDate };
