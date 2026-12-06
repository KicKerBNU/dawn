# Dawn

Dawn is a local web app for the daily Project Dawn routine. It stores one work entry per day (hours, pain points, and what you need to remember), compares that time with the money you record each month, and sends one email when it is time to start.

## Stack

Vue 3 (Composition API), Pinia, Vue Router, Vite, Vitest, Tailwind CSS theme tokens, Storybook, vue-i18n, and [Resend](https://resend.com) for the daily email.

The screen is organized by domain under `src/domains` (`routine`, `work-log`, `earnings`, `notifications`). Shared controls live in `src/shared/ui` and are the only buttons and fields the screens use. Stories for those controls are in Storybook.

Another project can import the same controls from this package:

- `dawn/ui`
- `dawn/tokens.css`

## Setup

```bash
yarn install
cp .env.example .env
yarn dev
```

Open http://localhost:5173. The API listens on http://127.0.0.1:8787 and Vite proxies `/api` to it.

Add `RESEND_API_KEY` to `.env` before a reminder can be delivered. Until a domain is verified, Resend's onboarding sender only delivers to the email on your Resend account. Set `RESEND_FROM` once you have a verified sender.

The daily email is sent by the API process. Leave `yarn dev` running at the chosen time. It sends once, during the two minutes after that time, then waits until the next day. A test email does not count as the daily send.

## Scripts

- `yarn dev` — UI and API
- `yarn test` — Vitest
- `yarn storybook` — shared components
- `yarn build` — token gate, typecheck, and production bundle. The gate prints `PASS token gate` or stops with `FAIL token gate` when a component uses a length that is not on the spacing scale.
- `NODE_ENV=production yarn server` — API plus the built UI from `dist`

Work logs, payments, and reminder settings are stored in `data/dawn.json` on this machine.
