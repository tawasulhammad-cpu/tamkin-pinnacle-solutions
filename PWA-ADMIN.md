# TAMKIN Admin — installable app + new-registration alerts

The Founder dashboard at https://tamkinpinnacle.online/admin.html is an installable PWA.
When someone registers, the Worker sends a Web Push notification to every enrolled
founder device; tapping it opens the app straight on **Pending approvals** with the
new applicant highlighted. The Zoho email to the founder is still sent as a fallback/
record, and its link also opens pending approvals.

## Install + enable alerts (do this on each phone/desktop)

### Android (Chrome)
1. Open https://tamkinpinnacle.online/admin.html
2. Tap **Install app** in the burgundy bar at the bottom (or browser menu → *Install app / Add to Home screen*).
3. Open **TAMKIN Admin** from the home screen, sign in as Founder.
4. Tap **Enable alerts** and allow notifications. A test notification should arrive — tap it; it opens pending approvals.

### Desktop (Chrome/Edge)
1. Open https://tamkinpinnacle.online/admin.html
2. Click **Install app** in the bottom bar, or the install icon in the address bar.
3. Open the installed **TAMKIN Admin** app, sign in, click **Enable alerts**, allow notifications, and check the test notification.

### iPhone/iPad (Safari, iOS 16.4+)
1. Open https://tamkinpinnacle.online/admin.html in Safari.
2. Tap **Share → Add to Home Screen**.
3. Open **TAMKIN Admin** from the home-screen icon (push only works from the installed app on iOS), sign in, tap **Enable alerts** and allow notifications.

## How it works
- `admin.webmanifest` — app name, burgundy theme, TAMKIN logo icons (512×512), start URL = pending approvals, Approvals shortcut.
- `admin-sw.js` — service worker: network-first shell cache (approvals never stale), push display, tap → focus/open app on pending approvals.
- `admin-pwa.js` — install prompt, Enable alerts / send-test bar, deep-link highlighting of the new applicant.
- `src/push.js` — VAPID Web Push (RFC 8291/8292) in the Cloudflare Worker. Keys come from `VAPID_PUBLIC_KEY`/`VAPID_PRIVATE_KEY` secrets if set, otherwise a pair is generated once and stored in the `TOKENS` KV. Device subscriptions are stored in KV (`push_sub_*`) and only the signed-in founder can enrol a device (`/admin/push/subscribe`). Dead subscriptions are pruned automatically.
- Registration (`POST /register`) pushes to all enrolled devices and still emails the founder via Zoho as fallback.

## Troubleshooting
- **No Install button:** use the browser menu (*Install app / Add to Home screen*); on iOS use Share → Add to Home Screen.
- **Enable alerts says sign in first:** enrolment is tied to the founder session — sign in, then tap again.
- **Alerts blocked:** allow notifications for tamkinpinnacle.online in browser/site settings, then tap Enable alerts.
- **Test says no device accepted:** tap Enable alerts on that device while signed in; each phone/desktop enrols separately.
