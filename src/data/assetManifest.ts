// Local brand images live in /assets/brands.
// Add your own images and map them below using brandId -> require(...).
// Example: korzinka: require("../../assets/brands/korzinka.png"),
//
// IMPORTANT: The require path must be a static string and the file must exist.
// If you add a new brand in seed data, add its image here or it will use the fallback avatar.

export const brandAssets: Record<string, number> = {
  korzinka: require("../../assets/brands/korzinka.png"),
  chayhana: require("../../assets/brands/chayhana.png"),
  "navruz-fit": require("../../assets/brands/navruz-fit.png"),
  "buta-fashion": require("../../assets/brands/buta-fashion.png"),
  "texno-market": require("../../assets/brands/texno-market.png"),
  "yurak-taxi": require("../../assets/brands/yurak-taxi.png"),

  // Add more mappings below
  // my-brand-id: require("../../assets/brands/my-brand-id.png"),
};
