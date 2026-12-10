# louisatest

A copy of the **Laos HC Dispensing** prototype, cut down to that one prototype for user testing in Laos (Dec 2026).

- Built from `msupply-foundation/open-msupply-internal`, branch `prototypes`, commit `fe18a65` (the same build as https://msupply-foundation.github.io/ux-testing/prototypes/#/hc-dispensing).
- Only the HC dispensing prototype is included. Other prototypes (procurement, purchase orders, settings, etc.) are removed; their menu items say "isn't part of this prototype".
- Opens on the **Dispensing records** list. *New dispensing record* goes to the simple dispensing screen.
- Feedback notes stay in the browser (Copy / Download); they are not sent to the shared Google Sheet.

The source changes are in `source-changes/louisatest.patch`. To rebuild: apply the patch on that commit, then in `frontend/` run `pnpm install` and `VITE_BASE_PATH=./ pnpm exec vite build --config vite.prototypes.config.ts`, and copy `dist-prototypes/` here.

Open `index.html` through any static web server (or GitHub Pages). It doesn't work opened straight from the file system.
