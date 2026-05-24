# Plant Observe

Expo React Native app for recording plant observations, synced to Supabase (henekoo's Project).

## Stack

- TypeScript, Expo Router, NativeWind (Tailwind)
- Supabase Auth + Postgres (`observations` table with RLS)
- Zustand (auth, UI theme, offline state)
- TanStack React Query with AsyncStorage persistence
- `react-native-maps` with Mapbox outdoors tiles (or CARTO fallback)
- Offline mutation queue flushed on reconnect

## Setup

```bash
npm install
npx expo start
```

## Lovable UI (`nature-compass-ui`)

The web UI is public: [henekoo/nature-compass-ui](https://github.com/henekoo/nature-compass-ui).

**Install** (downloads all files via GitHub API + installs deps — no git required):

```powershell
cd C:\Users\henek\.cursor\projects\empty-window
npm run lovable:install
```

Then run the app:

```powershell
cd nature-compass-ui
npm run dev
```

Alternative: `git clone https://github.com/henekoo/nature-compass-ui.git nature-compass-ui` then `bun install` or `npm install`.

Supabase credentials are in `.env` (gitignored). Copy from `.env.example` if needed.

## App icons

Branded icons live in `assets/icon.png` and `assets/splash-icon.png` (referenced from `app.json`).

## Mapbox (optional outdoors tiles)

1. Create a **public** token at [Mapbox access tokens](https://account.mapbox.com/access-tokens/create/).
2. Add it to `.env`:

```bash
# PowerShell
npm run mapbox:set -- -Token "pk.your-public-token"
```

Or set `EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=pk...` manually, then restart Expo.

Without a token, the map uses free CARTO Voyager tiles.

## Email confirmation (Supabase)

The app supports verified sign-up with deep link `plantobserve://(auth)/callback`.

**Enable in the dashboard** (one-time):

1. [Auth providers → Email](https://supabase.com/dashboard/project/omudhbcrklghayidwdrb/auth/providers) — turn on **Confirm email**.
2. [URL configuration](https://supabase.com/dashboard/project/omudhbcrklghayidwdrb/auth/url-configuration):
   - **Site URL:** `plantobserve://`
   - **Redirect URLs:** add `plantobserve://**` and `exp://**` (for Expo Go dev)

After sign-up, users see “Check your email”; the link opens the app and completes sign-in.

## Project structure

```
app/                 Expo Router screens
  (auth)/            Sign in, sign up, email callback
  (app)/(tabs)/      Observations, map, profile
  (app)/observation/ New + detail
src/
  components/        UI, auth, map, observation cards
  hooks/             Auth, observations, network, theme
  lib/               Supabase, query client, offline queue
  providers/         App-wide providers
  stores/            Zustand stores
  types/             Generated DB types
assets/              App icon and splash image
scripts/             set-mapbox-token.ps1
```

## Supabase

- **URL:** `https://omudhbcrklghayidwdrb.supabase.co`
- **Table:** `public.observations` (RLS: users CRUD own rows)
