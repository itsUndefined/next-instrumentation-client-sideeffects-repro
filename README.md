# instrumentation-client body dropped by Turbopack when the app declares `sideEffects`

Minimal Pages Router app. `instrumentation-client.ts` runs code at the top level (as a
monitoring SDK's `init()` does) and re-exports `onRouterTransitionStart` from another
module. `package.json` declares `"sideEffects": ["**/*.css"]`.

## Reproduce

```sh
npm install
npx next build
grep -l INSTRUMENTATION_CLIENT_BODY_RAN .next/static/chunks/*.js
```

- **Expected:** one chunk contains `INSTRUMENTATION_CLIENT_BODY_RAN`.
- **Actual on 16.4.x (Turbopack):** no chunk contains it, so the top-level code never
  runs in the browser.

The body is kept when any one of these changes:

- Next.js 16.3.5 instead of 16.4.6 (`npm install next@16.3.5`).
- The `sideEffects` field is removed from `package.json`.
- `./instrumentation-client.ts` is added to `sideEffects`.
- The re-export becomes a local export (`export function onRouterTransitionStart`).
- The build uses webpack (`npx next build --webpack`).
