# Realms at War - Intro + Lobby

Flow: **Splash (intro logo) -> Loading -> Login as Guest -> Lobby**

Lobby mein: profile + level, Gold & Gems, 3D character (Beginner Bundle pehna hua),
event banner, squad slots, Missions / Events / Friends / Ranking, Character / Army / Weapons /
Collection / Vault, mode selector aur START button.

## Chalane ka tareeqa

    npm install
    npm run dev          # PC par: http://localhost:5173
                         # phone (same WiFi) par: terminal wala "Network" address kholo
    npm run build        # production build -> dist/

Phone ko LANDSCAPE (leta hua) rakho.

## Android (APK) mein
`npm run build` ke baad `dist/` ke andar ki sari files apne Android project ke
`app/src/main/assets/game/` mein copy kar do (purani files delete kar ke).
`vite.config.ts` mein `base: './'` pehle se set hai.

## Files kahan hain

| Kya badalna hai                         | File                                   |
|-----------------------------------------|----------------------------------------|
| Beginner Bundle items / Gold / Gems     | `src/state/profile.ts` (BEGINNER_BUNDLE) |
| Naye player ke starting coins/gems      | `src/state/profile.ts` (createGuest)   |
| START dabane par kya ho                 | `src/screens/Lobby.tsx` -> `start()`   |
| Lobby ka layout / rang                  | `src/styles.css`                       |
| Character ka 3D model                   | `src/game/characterBuilder.ts`         |
| Loading tips / loading time             | `src/screens/Loading.tsx`              |
| Event banners                           | `src/screens/Lobby.tsx` (BANNERS) + `public/assets/` |

## Asli 3D character lagana (Free Fire jaisa)
1. Mixamo / Meshy se `.glb` model lo (rigged + idle animation).
2. `public/models/hero.glb` mein rakho.
3. `characterBuilder.ts` ki jagah `GLTFLoader` use karo:
   `import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'`
   aur `AnimationMixer` se idle animation chalao.
   `CharacterStage.tsx` mein sirf `buildLobbyCharacter()` wali line badalni hai.

## Note
Login abhi sirf Guest hai (data phone/browser ki localStorage mein save hota hai).
Google / Facebook buttons placeholder hain.
