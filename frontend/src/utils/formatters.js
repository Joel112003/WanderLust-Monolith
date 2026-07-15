// Canonical formatters — merged from utils/ and utilis/js/

export const formatPrice = (price, compact = false) => {
  const num = Number(price) || 0;
  if (compact && num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
};

export const formatINR = (n) =>
  (n ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const formatUSD = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);

export const formatDate = (date, options = { month: 'long', day: 'numeric', year: 'numeric' }) => {
  if (!date) return '';
  const d = new Date(date);
  return isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', options);
};

export const formatTimeAgo = (date) => {
  if (!date) return '';
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
  const intervals = { year: 31536000, month: 2592000, week: 604800, day: 86400, hour: 3600, minute: 60 };
  for (const [unit, secs] of Object.entries(intervals)) {
    const n = Math.floor(seconds / secs);
    if (n >= 1) return `${n} ${unit}${n > 1 ? 's' : ''} ago`;
  }
  return 'Just now';
};

export const formatRelativeTime = (date) => {
  const diffMs = Date.now() - new Date(date);
  const mins  = Math.floor(diffMs / 60_000);
  const hours = Math.floor(diffMs / 3_600_000);
  const days  = Math.floor(diffMs / 86_400_000);
  if (mins  < 1)  return 'Just now';
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 7)  return `${days}d ago`;
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
    ...(days > 365 && { year: 'numeric' }),
  });
};

export const formatMessageTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const diffSecs = (Date.now() - d) / 1000;
  if (diffSecs < 86400)  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  if (diffSecs < 172800) return 'Yesterday';
  if (diffSecs < 604800) return d.toLocaleDateString('en-US', { weekday: 'short' });
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const getListingImage = (listing) =>
  listing?.image?.url || listing?.images?.[0]?.url || listing?.image || '/default-listing.jpg';

export const normalizeListing = (listing) => {
  if (!listing) return null;
  return {
    ...listing,
    price:    listing.price    ?? 0,
    image:    listing.image    ?? { url: '/default-listing.jpg' },
    title:    listing.title    || 'Untitled Listing',
    location: listing.location || 'Location not specified',
  };
};

export const truncate = (text, maxLength = 100) =>
  text?.length > maxLength ? `${text.slice(0, maxLength)}...` : (text ?? '');

export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';

