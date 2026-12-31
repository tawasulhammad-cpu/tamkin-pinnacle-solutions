# TAMKIN Pinnacle Solutions (proposed private enterprise, Northern Cyprus)

Private-access website with founder-approved member accounts.

## How access works

- `index.html` — public private-access gate at https://tamkinpinnacle.online/ (GitHub Pages).
- `register.html` — account request form. Requests stay pending until the founder approves them.
- `login.html` — approved member sign-in. On success the Worker sets an HttpOnly session cookie and the browser opens the full main TAMKIN website at `https://tamkin-registration.tawasulhammad.workers.dev/member/`.
- `src/worker.js` — Cloudflare Worker (`tamkin-registration`). It handles registration, member login/session (`/login`, `/me`, `/logout`), the protected member website (`/member/`, `/member/assets/…`, `/member/downloads/…`), founder admin endpoints and push notifications. D1 stores users; KV stores sessions and push subscriptions.
- The full main website served to approved members is the complete site from commit `7c3e5ce`, including its assets and documents. Documents are served inline (view-only) with download attributes removed. Unauthenticated requests to `/member/` redirect to `login.html`.

## Founder admin PWA (separate)

- `admin.html` + `admin.webmanifest` + `admin-sw.js` + `admin-pwa.js` — founder-only dashboard/PWA for registration approvals and push notifications. It contains no member website content and uses a separate founder bearer-token sign-in; a member session cannot access admin endpoints.
- See `PWA-ADMIN.md` for installation and VAPID secret setup.

## Deployment

- GitHub Pages publishes the gate, login, registration and admin PWA from `main`.
- Cloudflare Workers Builds deploys `src/worker.js` from `main` using `wrangler.toml`.
- The domain zone is not in the Cloudflare account used by the Worker, so the protected member website is served from the Worker domain. If the zone is later added to Cloudflare, add `api.tamkinpinnacle.online` as a Worker custom domain and a `tamkinpinnacle.online/member*` route; the Worker already sets a `.tamkinpinnacle.online` session cookie on that host.

## Notes

- This repository is public, so the historical full website is visible in git history. The Worker session controls access through the live member route; for true content privacy, move the site source to private storage (for example R2/KV) or a private repository with a Worker token.
- No passwords, tokens or private credentials are stored in this repository. Worker secrets are configured in Cloudflare.

## Institutional framework (2026-12-31)
See docs/institutional-framework.md and docs/maps/README.md. No approval, partnership, authority, demand, funding or legal certainty is claimed.
