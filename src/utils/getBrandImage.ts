import { brandAssets } from "../data/assetManifest";

export function getBrandImage(brandId: string) {
  return brandAssets[brandId] ?? null;
}
