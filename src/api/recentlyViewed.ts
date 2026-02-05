import { delay, withData } from "./db";

export async function getRecentlyViewed(userId: string) {
  await delay(200);
  return withData((data) => data.recentlyViewedByUser[userId] ?? []);
}

export async function setRecentlyViewed(userId: string, items: string[]) {
  await delay(150);
  return withData((data) => {
    data.recentlyViewedByUser[userId] = items;
    return items;
  });
}
