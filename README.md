# Diabetes Clinic Management

The clinic frontend runs on Next.js 16 (App Router), React 19, Redux Toolkit, and Tailwind CSS. The existing backend API and public URLs are preserved.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm install
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` to your clinic backend, including its API prefix. Next.js embeds this public URL at build time. The existing `REACT_APP_API_URL` variable remains supported as a migration fallback; new configuration should use `NEXT_PUBLIC_API_URL`.

```sh
npm run dev
```

Open http://localhost:3000. The root redirects to `/clinic`, the login page. On Windows PowerShell with scripts disabled, use `npm.cmd` in place of `npm`.

For production:

```sh
npm run build
npm start
```

Deploy using a Next.js-compatible Node host. The old Create React App/GitHub Pages deployment scripts have been removed.

## Structure

- `src/app`: Next.js pages, dynamic patient routes, root layout, and Redux provider.
- `src/screens`: clinical screens reused by the corresponding Next.js routes.
- `src/Components`: navigation, forms, tables, dialogs, and anatomy maps.
- `src/redux`: API requests and application state; each provider creates its own store.
- `src/lib/anatomy-regions.mjs`: image-space geometry and stable region IDs.

Patient case, history, and appointment-detail pages obtain patient IDs from the URL so direct links and refreshes work.

## Anatomy maps

`FirstPhoto` and `SecondPhoto` use one reusable SVG map. Each illustration and its selectable regions share the same coordinate system, so they stay aligned at every viewport size. The full lower-leg image is displayed without cropping.

Click a region, use arrow keys and Enter/Space, or use the region picker. Selected regions can be removed from the selection list. Saved-record dialogs are read-only and show the regions belonging to their displayed case. Existing string, numeric, and JSON-encoded saved IDs are accepted; new values retain the original string ID format. The duplicated foot region 27 ID has been corrected.

## Verification

```sh
npm test
npm run build
npm run test:e2e
```

Unit tests verify stable IDs, selection normalization, and geometry bounds. Playwright checks direct routes, desktop/mobile overflow, navigation, and map editing/viewing with synthetic API responses. It uses installed Chrome on Windows; set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to override the browser executable. Screenshots and traces are written to ignored `test-results` on browser test runs. Live backend authentication and persistence require your backend and account.
