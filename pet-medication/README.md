# Pet Medication Tracker

A multi-pet medication tracker: today's doses with swipe to complete or
snooze, pet profiles, medication supply counts, a history calendar, and
stats. Data is kept in the browser's local storage.

- `app.jsx` — the React source, recovered from a Claude artifact
  (https://claude.ai/public/artifacts/85536731-fc34-4c45-b4f8-c8ef7a4c61a5)
  on 2026-12-30. The sample pets and medications are fictional demo data.
- `app.js` — the bundled build that `index.html` runs. Rebuild by bundling
  an entry that renders `App` from `app.jsx` and shims `window.storage`
  onto `localStorage` (the artifact's storage API).
- `index.html` — entry point.

Live at https://heycristobal.com/vault/pet-medication/
