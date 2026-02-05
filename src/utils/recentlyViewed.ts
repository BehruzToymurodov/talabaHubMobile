export function updateRecentlyViewed(current: string[], discountId: string, max = 10) {
  const next = [discountId, ...current.filter((id) => id !== discountId)];
  return next.slice(0, max);
}
