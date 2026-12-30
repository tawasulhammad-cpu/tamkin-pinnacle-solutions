/* Web Push (RFC 8291 aes128gcm + RFC 8292 VAPID) for the Founder dashboard.
   VAPID keys: uses VAPID_PUBLIC_KEY/VAPID_PRIVATE_KEY secrets when set;
   otherwise generates a key pair once and stores it in the TOKENS KV
   (same store that already holds sessions), so no manual key handling. */
const enc = new TextEncoder();

function b64url(bytes) {
  let s = '';
  const b = new Uint8Array(bytes);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(s) {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const raw = atob(String(s).replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
function concat(parts) {
  const len = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(len);
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}
async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8);
  return new Uint8Array(bits);
}

async function getVapid(env) {
  if (env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY) {
    return { publicKey: env.VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY };
  }
  const stored = await env.TOKENS.get('vapid_keys_v1');
  if (stored) { try { const k = JSON.parse(stored); if (k.publicKey && k.privateKey) return k; } catch (e) {} }
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const pub = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const jwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
  const keys = { publicKey: b64url(pub), privateKey: jwk.d };
  await env.TOKENS.put('vapid_keys_v1', JSON.stringify(keys));
  return keys;
}

export async function pushConfig(env) {
  const { publicKey } = await getVapid(env);
  return { ok: true, push_enabled: true, vapid_public_key: publicKey };
}

async function subKey(endpoint) {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(endpoint));
  return 'push_sub_' + [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 40);
}

export async function saveSubscription(env, sub, device) {
  if (!sub || typeof sub.endpoint !== 'string' || !sub.endpoint.startsWith('https://') ||
      !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
    return { ok: false, error: 'Invalid push subscription.' };
  }
  const key = await subKey(sub.endpoint);
  await env.TOKENS.put(key, JSON.stringify({
    subscription: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } },
    device: String(device || '').slice(0, 160),
    created_at: new Date().toISOString()
  }));
  return { ok: true, message: 'Alerts enabled on this device.' };
}

export async function removeSubscription(env, endpoint) {
  if (endpoint) await env.TOKENS.delete(await subKey(String(endpoint)));
  return { ok: true };
}

async function vapidJwt(env, vapid, audience) {
  const header = b64url(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const payload = b64url(enc.encode(JSON.stringify({
    aud: audience,
    exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60,
    sub: env.VAPID_SUBJECT || 'mailto:info@tamkinpinnacle.online'
  })));
  const pub = unb64url(vapid.publicKey);
  const key = await crypto.subtle.importKey('jwk', {
    kty: 'EC', crv: 'P-256', ext: true,
    x: b64url(pub.slice(1, 33)), y: b64url(pub.slice(33, 65)), d: vapid.privateKey
  }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(header + '.' + payload));
  return header + '.' + payload + '.' + b64url(sig);
}

async function encryptPayload(sub, plaintext) {
  const uaPublic = unb64url(sub.keys.p256dh);
  const authSecret = unb64url(sub.keys.auth);
  const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, pair.privateKey, 256));
  const keyInfo = concat([enc.encode('WebPush: info\0'), uaPublic, asPublic]);
  const ikm = await hkdf(authSecret, secret, keyInfo, 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const padded = concat([enc.encode(plaintext), new Uint8Array([2])]);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, padded));
  const rs = new Uint8Array(4);
  new DataView(rs.buffer).setUint32(0, 4096);
  return concat([salt, rs, new Uint8Array([asPublic.length]), asPublic, cipher]);
}

async function sendOne(env, vapid, sub, payload) {
  const body = await encryptPayload(sub, JSON.stringify(payload));
  const jwt = await vapidJwt(env, vapid, new URL(sub.endpoint).origin);
  const res = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      'Authorization': 'vapid t=' + jwt + ', k=' + vapid.publicKey,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      'TTL': '86400',
      'Urgency': 'high'
    },
    body
  });
  return res.status;
}

/* Sends to every enrolled founder device. Dead subscriptions (404/410) are pruned. */
export async function sendPushToAll(env, payload) {
  const vapid = await getVapid(env);
  let sent = 0, failed = 0, total = 0; const results = [];
  let cursor;
  do {
    const list = await env.TOKENS.list({ prefix: 'push_sub_', cursor });
    cursor = list.list_complete ? undefined : list.cursor;
    for (const k of list.keys) {
      const raw = await env.TOKENS.get(k.name);
      if (!raw) continue;
      total++;
      try {
        const record = JSON.parse(raw);
        const status = await sendOne(env, vapid, record.subscription, payload);
        results.push({ status, host: new URL(record.subscription.endpoint).host, created_at: record.created_at || null }); if (status >= 200 && status < 300) sent++;
        else {
          failed++;
          if (status === 404 || status === 410) await env.TOKENS.delete(k.name);
          console.log('push send status', status);
        }
      } catch (e) { failed++; console.log('push send error', String(e)); }
    }
  } while (cursor);
  const result = { ok: sent > 0, sent, failed, total, results, at: new Date().toISOString(), title: payload && payload.title || null }; console.log('push result', JSON.stringify(result)); try { await env.TOKENS.put('push_last_result', JSON.stringify(result)); } catch (e) { console.log('push result store error', String(e)); } return result;
}
