# TalabaHub Mobile (Expo + React Native)

TalabaHub is a student verification + discounts marketplace for Uzbekistan. This project is a **fully runnable Expo React Native app** with mock persistence, local Uzbek partner data, and a modern blue-themed UI.

## What Expo Is (Simple Explanation)
Expo is a toolchain that lets you build React Native apps quickly without touching native iOS/Android code. You write JavaScript/TypeScript, and Expo handles the native build, bundling, and device testing for you.

## Prerequisites (Linux + Android)
1. **Node.js** (recommend Node 20 LTS)
2. **npm** (comes with Node)
3. **Expo CLI** (you will use `npx`, no global install required)

## Install & Run
From the project root:

```bash
npm install
npx expo start -c
```

## Run on an Android Phone (Expo Go)
1. Install **Expo Go** from the Google Play Store.
2. Run `npx expo start -c`.
3. In the Metro output, scan the QR code with Expo Go.
4. If LAN QR does not work, choose **“Tunnel”** from the Expo CLI and scan again.

## Add Local Partner Images
Place your brand logos/photos in:

```
/assets/brands
```

Then map them in:

```
src/data/assetManifest.ts
```

Example:

```ts
export const brandAssets = {
  korzinka: require("../../assets/brands/korzinka.png"),
  // add more brandId -> require(...) mappings here
};
```

If an image is missing, the app falls back to a clean initials-based avatar automatically.

## Theme & Language Persistence
AsyncStorage keys used:
- `talabahub.theme` — persisted light/dark theme choice
- `talabahub.lang` — persisted language (EN/UZ/RU)
- `talabahub.session` — auth session token + user
- `talabahub.data` — mock API data store (brands, discounts, verifications, saved, viewed)
- `talabahub.onboarding` — onboarding progress per user

## Mock API Data (Persistence + Reset)
All mock data lives in `talabahub.data`. To reset:
- On Android: **Expo Go → App Details → Clear Storage**
- Or uninstall the app and reinstall Expo Go

Seed data is defined in:
```
src/data/seed.ts
```

## Demo Credentials
- **student:** `student@example.com` / `Student123!`
- **admin:** `admin@example.com` / `Admin123!`

## Production Builds (EAS)
1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```
2. Login:
   ```bash
   eas login
   ```
3. Configure:
   ```bash
   eas build:configure
   ```
4. Build Android:
   ```bash
   eas build -p android
   ```

EAS will produce an **AAB** or **APK** you can distribute.

## Common Issues & Fixes
- **Metro cache issues:**
  ```bash
  npx expo start -c
  ```
- **Reanimated plugin error:**
  Make sure `babel.config.js` includes `react-native-reanimated/plugin`.
- **Camera or gallery permission denied:**
  Re-open the app and allow camera/gallery permissions in Android settings.

---

If you want me to extend or refine any module, just say the word.
