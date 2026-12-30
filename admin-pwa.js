/* TAMKIN Founder dashboard: install prompt + Web Push enrolment. Scope is /admin.html only; stale registrations from the old root scope must be unsubscribed before unregistering, and subscribe must wait for an active worker, otherwise Chrome fails with 'Registration failed - push service error' after a scope change/reinstall. */
(function () {
  'use strict';
  var API = 'https://tamkin-registration.tawasulhammad.workers.dev';
  var deferredPrompt = null; if ('serviceWorker' in navigator) { ensureRegistration().then(function () { refresh(); }).catch(function () {}); }
  var registration = null;
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent); if (standalone && location.pathname !== '/admin.html') { location.replace('/admin.html?view=pending&source=pwa'); return; }

  function token() { try { return sessionStorage.getItem('tamkin_admin_token') || localStorage.getItem('tamkin_admin_token') || ''; } catch (e) { return ''; } }
  var barDismissed = false; var alertsBusy = false; var lastSignedIn = null; var autoSynced = false; var alertsOn = false; var statusHoldUntil = 0; function bottomSync() { var tg = document.getElementById('tamkin-alerts-toggle'); var bs = document.getElementById('tamkin-alerts-bottom-status'); var tb = document.getElementById('tamkin-send-test'); var denied = ('Notification' in window) && Notification.permission === 'denied'; var unsupported = !('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window); if (tg) { tg.checked = !!alertsOn; tg.disabled = alertsBusy; } if (tb) tb.disabled = alertsBusy || !alertsOn; if (bs && Date.now() > statusHoldUntil) bs.textContent = unsupported ? 'Alerts OFF - Notifications are not supported in this browser/app. Open TAMKIN Admin in Chrome/Edge or the installed app.' : (denied ? 'Alerts OFF - Blocked in browser settings. Allow notifications for this app/site, then switch On.' : (alertsOn ? 'Alerts ON for this device.' : 'Alerts OFF for this device. Switch On to enable.')); } function disableAlerts() { if (alertsBusy) return; alertsBusy = true; statusHoldUntil = Date.now() + 20000; msg('Switching alerts off on this device…'); syncUI(); ensureRegistration().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) { if (!sub) return null; var endpoint = sub.endpoint; return fetch(API + '/admin/push/unsubscribe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ endpoint: endpoint }) }).then(function () { return sub.unsubscribe(); }); }).then(function () { alertsOn = false; alertsBusy = false; statusHoldUntil = Date.now() + 20000; msg('Alerts OFF for this device.'); syncUI(); refresh(); }).catch(function (e) { alertsBusy = false; statusHoldUntil = Date.now() + 20000; msg('Could not switch alerts off: ' + (e && e.message ? e.message : e)); syncUI(); refresh(); }); } window.tamkinToggleAlerts = function (on) { if (on) enableAlerts(); else disableAlerts(); }; window.tamkinSendTest = function () { if (!alertsOn) { statusHoldUntil = Date.now() + 20000; msg('Alerts are OFF for this device. Switch On first, then send a test.'); bottomSync(); return; } sendTest(false); }; window.tamkinEnableAlerts = function () { enableAlerts(); }; function headerLabel() { return alertsBusy ? 'Enabling alerts…' : (alertsOn ? 'Alerts on ✓' : 'Enable alerts'); } function signedIn() { var d = document.getElementById('dash'); return !!token() && !!d && !d.classList.contains('hidden'); } function headerButton() { return null; var b = document.getElementById('tamkin-header-alerts'); if (b) { b.onclick = function () { enableAlerts(); }; return b; } var h = document.querySelector('header.top'); if (!h) return null; b = document.createElement('button'); b.id = 'tamkin-header-alerts'; b.type = 'button'; b.textContent = 'Enable alerts'; b.setAttribute('aria-label', 'Enable alerts'); b.style.cssText = 'background:linear-gradient(180deg,#e8cf9a,#c9a45c);color:#0b1220;border:0;border-radius:999px;padding:12px 20px;min-height:48px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:relative;z-index:2;max-width:100%'; b.onclick = function () { enableAlerts(); }; var lo = document.getElementById('logout'); if (lo && lo.parentNode === h) h.insertBefore(b, lo); else h.appendChild(b); return b; } function removeBar() { var el = document.getElementById('tamkin-pwa-bar'); if (el) el.remove(); if (document.body) document.body.style.paddingBottom = ''; } function syncUI() { var on = signedIn(); var hb = headerButton(); if (hb) { hb.style.display = on ? '' : 'none'; hb.classList.toggle('hidden', !on); var st = document.getElementById('tamkin-alerts-status'); if (st) st.classList.toggle('hidden', !on); bottomSync(); hb.disabled = alertsBusy; hb.textContent = headerLabel(); } if (!on || barDismissed) removeBar(); else bar(); if (on !== lastSignedIn) { lastSignedIn = on; if (on) refresh(); } } function b64ToBytes(s) {
    var pad = '='.repeat((4 - (s.length % 4)) % 4);
    var raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }

  /* Deep link: notification tap lands on pending approvals, highlighting the new user. */
  function applyDeepLink() {
    var q = new URLSearchParams(location.search);
    if (q.get('view') !== 'pending') return;
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var dash = document.getElementById('dash');
      var btn = document.querySelector('[data-f="pending"]');
      if (dash && !dash.classList.contains('hidden') && btn) {
        if (!btn.classList.contains('on')) btn.click();
        var id = q.get('user');
        if (id) {
          var act = document.querySelector('[data-act="approve"][data-id="' + id + '"]');
          var card = act && act.closest('.user');
          if (card) {
            card.style.outline = '2px solid #c9a45c';
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            clearInterval(timer);
            return;
          }
        } else { clearInterval(timer); return; }
      }
      if (tries > 40) clearInterval(timer);
    }, 500);
  }

  function bar() { if (!signedIn() || barDismissed) { removeBar(); return; }
    if (document.getElementById('tamkin-pwa-bar')) return;
    var el = document.createElement('div');
    el.id = 'tamkin-pwa-bar';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Install TAMKIN Admin app and enable alerts');
    el.style.cssText = 'position:relative;width:auto;max-height:calc(100dvh - 24px);overflow-y:auto;box-sizing:border-box;z-index:1;max-width:860px;margin:16px auto;background:#741634;border:1px solid #c9a45c;border-radius:16px;padding:16px;display:flex;flex-direction:column;align-items:stretch;gap:14px;box-shadow:0 12px 40px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif;color:#eef2f8';
    el.innerHTML =
      '<div style="display:flex;gap:12px;align-items:flex-start;min-width:0"><img src="/assets/favicon.png" alt="" width="44" height="44" style="border-radius:10px;flex:0 0 auto">' +
      '<div style="flex:1 1 auto;min-width:0;padding-right:34px"><div style="font-weight:700;font-size:16px;line-height:1.3">TAMKIN Admin app</div>' +
      '<div id="tamkin-pwa-msg" style="font-size:14px;line-height:1.5;color:#c3d0e4;margin-top:4px;overflow-wrap:break-word">Install the app and turn on alerts so a new registration pings this device — tap it to approve.</div></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:10px;width:100%">' +
      '<button id="tamkin-pwa-install" type="button" style="background:#c9a45c;color:#0b1220;border:0;border-radius:10px;padding:12px 16px;font-weight:700;cursor:pointer;width:100%;min-height:48px;white-space:normal;line-height:1.35;box-sizing:border-box;font-size:15px">Install app</button>' +
      '<button id="tamkin-pwa-alerts" type="button" style="background:transparent;color:#e8cf9a;border:1px solid #c9a45c;border-radius:10px;padding:12px 16px;font-weight:600;cursor:pointer;width:100%;min-height:48px;white-space:normal;line-height:1.35;box-sizing:border-box;font-size:15px">Enable alerts</button>' +
      '</div>' +
      '<button id="tamkin-pwa-close" type="button" aria-label="Dismiss" style="background:none;border:0;color:#9fb0c8;font-size:18px;cursor:pointer;position:absolute;top:6px;right:6px;width:44px;height:44px;line-height:1">&times;</button>';
    var dashEl2 = document.getElementById('dash'); var hdrEl = dashEl2 ? dashEl2.querySelector('header.top') : null; if (hdrEl && hdrEl.parentNode) hdrEl.parentNode.insertBefore(el, hdrEl.nextSibling); else if (dashEl2) dashEl2.insertBefore(el, dashEl2.firstChild); else return;
    document.getElementById('tamkin-pwa-close').onclick = function () { barDismissed = true; removeBar(); };
    document.getElementById('tamkin-pwa-install').onclick = install;
    document.getElementById('tamkin-pwa-alerts').onclick = enableAlerts;
    refresh();
  }
  function msg(t) { var m = document.getElementById('tamkin-pwa-msg'); if (!m && signedIn()) { barDismissed = false; bar(); m = document.getElementById('tamkin-pwa-msg'); } if (m) m.textContent = t; var hs = document.getElementById('tamkin-alerts-status'); if (hs) hs.textContent = t; var bs = document.getElementById('tamkin-alerts-bottom-status'); if (bs && Date.now() < statusHoldUntil) bs.textContent = t; }

  function refresh() { alertsOn = false; var hb = headerButton(); if (hb) { hb.style.display = signedIn() ? '' : 'none'; hb.classList.toggle('hidden', !signedIn()); bottomSync(); hb.disabled = alertsBusy; hb.textContent = headerLabel(); }
    var installBtn = document.getElementById('tamkin-pwa-install');
    var alertsBtn = document.getElementById('tamkin-pwa-alerts');
    if (!installBtn) return;
    if (standalone) installBtn.style.display = 'none';
    else if (!deferredPrompt && isIOS && !alertsBusy && Date.now() > statusHoldUntil) msg('On iPhone/iPad: tap Share, then "Add to Home Screen". Then open TAMKIN Admin from your home screen and tap Enable alerts.');
    else if (!deferredPrompt && !alertsBusy && Date.now() > statusHoldUntil) msg('Install: use your browser menu — "Install app" (Android/Chrome) or the install icon in the address bar (desktop). Then tap Enable alerts.');
    if (!('Notification' in window) || !('PushManager' in window)) {
      alertsBtn.textContent = 'Alerts unsupported here';
      alertsBtn.disabled = false; return;
      return;
    }
    if (Notification.permission === 'denied') { alertsBtn.textContent = 'Alerts blocked in browser settings'; return; }
    if (registration) registration.pushManager.getSubscription().then(function (sub) {
      if (sub && Notification.permission === 'granted') {
        alertsOn = true; bottomSync(); alertsBtn.textContent = 'Alerts on — re-sync & send test';
        alertsBtn.onclick = enableAlerts; if (token()) subscribe().catch(function () {});
        if (standalone) msg('Alerts are on for this device. New registrations will ping you here; tap the notification to approve.');
      }
    }).catch(function () {});
  }

  function install() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice.outcome === 'accepted') msg('Installing… open TAMKIN Admin from your home screen / desktop, sign in, then tap Enable alerts.');
        deferredPrompt = null; refresh();
      });
    } else if (isIOS) msg('Tap the Share button in Safari, choose "Add to Home Screen", then open TAMKIN Admin from the new icon.');
    else msg('Open your browser menu and choose "Install app" / "Add to Home screen" (Android) or click the install icon in the address bar (desktop Chrome/Edge).');
  }

  function waitForActive(reg) { return new Promise(function (resolve) { if (!reg || reg.active) { resolve(reg); return; } var worker = reg.installing || reg.waiting; if (!worker) { resolve(reg); return; } var done = false; function finish() { if (!done) { done = true; resolve(reg); } } worker.addEventListener('statechange', function () { if (worker.state === 'activated' || worker.state === 'redundant') finish(); }); setTimeout(finish, 10000); }); } function clearRegistration(reg) { if (!reg) return Promise.resolve(false); return reg.pushManager.getSubscription().then(function (sub) { return sub ? sub.unsubscribe() : false; }).catch(function () { return false; }).then(function () { return reg.unregister(); }).catch(function () { return false; }); } function ensureRegistration() { return navigator.serviceWorker.getRegistrations().then(function (rs) { var stale = rs.filter(function (r) { return r.scope !== location.origin + '/admin.html'; }); return Promise.all(stale.map(clearRegistration)); }).then(function () { return navigator.serviceWorker.register('/admin-sw.js', { scope: '/admin.html', updateViaCache: 'none' }); }).then(waitForActive).then(function (reg) { registration = reg; return reg; }); } function keyMatches(sub, bytes) { try { var k = sub && sub.options && sub.options.applicationServerKey; if (!k) return false; var a = new Uint8Array(k); if (a.length !== bytes.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== bytes[i]) return false; return true; } catch (e) { return false; } } function freshSubscribe(bytes, force) { return ensureRegistration().then(function (reg) { return reg.pushManager.getSubscription().then(function (existing) { if (existing && !force && keyMatches(existing, bytes)) return existing; var opts = { userVisibleOnly: true, applicationServerKey: bytes.buffer }; if (existing) return existing.unsubscribe().then(function () { return reg.pushManager.subscribe(opts); }); return reg.pushManager.subscribe(opts); }); }); } function subscribeWithRecovery(bytes, force) { return freshSubscribe(bytes, force).catch(function (err) { var text = String((err && err.name) || '') + ' ' + String((err && err.message) || err); if (!/push service error|AbortError|different applicationServerKey|no active Service Worker/i.test(text)) throw err; return clearRegistration(registration).then(function () { registration = null; return freshSubscribe(bytes, force); }); }); } function subscribe(force) {
    return fetch(API + '/push/config').then(function (r) { return r.json(); }).then(function (cfg) {
      if (!cfg.vapid_public_key) throw new Error('Push is not configured on the server yet. Email alerts remain active.');
      var keyBytes = b64ToBytes(cfg.vapid_public_key); if (keyBytes.length !== 65 || keyBytes[0] !== 4) throw new Error('Server VAPID public key is invalid. Email alerts remain active.'); return subscribeWithRecovery(keyBytes, force);
    }).then(function (sub) {
      return fetch(API + '/admin/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token() },
        body: JSON.stringify({ subscription: sub.toJSON(), device: navigator.userAgent.slice(0, 160) })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (!d.ok) throw new Error(d.error || 'Could not save this device.');
        return d;
      });
    });
  }

  function enableAlerts() { if (alertsBusy) return; barDismissed = false; if (signedIn()) bar();
    if (!token()) { msg('Sign in as Founder first, then tap Enable alerts again so this device is registered to your account.'); return; }
    if (!('serviceWorker' in navigator)) { msg('Alerts are unsupported in this browser. Email alerts remain active.'); return; }
    alertsBusy = true; syncUI(); statusHoldUntil = Date.now() + 20000; msg('Waiting for notification permission…'); Notification.requestPermission().then(function (perm) {
      if (perm !== 'granted') { alertsBusy = false; syncUI(); msg('Notifications were not allowed. Enable them in your browser/site settings, then try again. Email alerts remain active.'); return; }
      return subscribe(true).then(function () {
        msg('Alerts are on for this device. Sending a test notification…');
        refresh();
        alertsBusy = false; alertsOn = true; syncUI(); return sendTest(true);
      });
    }).catch(function (e) { alertsBusy = false; syncUI(); msg(e.message || 'Could not enable alerts. Email alerts remain active.'); });
  }

  function sendTest(silent) {
    return fetch(API + '/admin/push/test', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token() } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.ok && d.sent > 0) statusHoldUntil = Date.now() + 20000; msg('Test notification sent to ' + d.sent + ' device(s). Tap it — it should open pending approvals.');
        else if (!silent) msg('No device accepted the test yet (' + (d.error || 'none subscribed') + '). Tap Enable alerts on each device.');
      })
      .catch(function () { if (!silent) msg('Test could not be sent. Check your connection and try again.'); });
  }

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; syncUI(); refresh(); });
  window.addEventListener('appinstalled', function () { deferredPrompt = null; msg('Installed. Open TAMKIN Admin, sign in, then tap Enable alerts.'); refresh(); });

  if ('serviceWorker' in navigator) {
    ensureRegistration().then(function (reg) {
      registration = reg;
      refresh();
    }).catch(function () {});
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'tamkin-push-resubscribe' && token() && Notification.permission === 'granted') subscribe().catch(function () {});
    });
  }

  function init() { try { headerButton(); syncUI(); bottomSync(); } catch (e) { var bs0 = document.getElementById('tamkin-alerts-bottom-status'); if (bs0) bs0.textContent = 'Alerts OFF - could not initialise: ' + (e && e.message ? e.message : e); } var dashEl = document.getElementById('dash'); var loginEl = document.getElementById('loginBox'); if (window.MutationObserver) { var obs = new MutationObserver(function () { syncUI(); }); if (dashEl) obs.observe(dashEl, { attributes: true, attributeFilter: ['class'] }); if (loginEl) obs.observe(loginEl, { attributes: true, attributeFilter: ['class'] }); } setInterval(syncUI, 700); applyDeepLink(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
