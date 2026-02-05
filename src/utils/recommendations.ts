import { Discount } from "../types";

export function buildRecommendations(
  discounts: Discount[],
  savedIds: string[],
  viewedIds: string[]
) {
  const scoreByCategory: Record<string, number> = {};
  const pushScore = (discountId: string, score: number) => {
    const item = discounts.find((d) => d.id === discountId);
    if (!item) return;
    scoreByCategory[item.category] = (scoreByCategory[item.category] ?? 0) + score;
  };

  savedIds.forEach((id) => pushScore(id, 3));
  viewedIds.forEach((id) => pushScore(id, 1));

  const ranked = [...discounts]
    .map((discount) => ({
      discount,
      score: scoreByCategory[discount.category] ?? 0,
    }))
    .sort((a, b) => b.score - a.score || (a.discount.featured ? -1 : 1))
    .map((item) => item.discount);

  return ranked.slice(0, 6);
}
