/**
 * Format large counts: 1200 → "1.2k", 1000000 → "1M"
 */
export const formatCount = (n: number): string => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
};

/**
 * Format distance: 1.5 → "1.5km", 5 → "5.0km"
 */
export const formatDistance = (km: number): string => `${km.toFixed(1)}km`;
