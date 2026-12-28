// AES-256-GCM Secret & Token Encryption Helper (backwards-compatible with legacy plaintext)
// Format: "enc:v1:<base64_iv_12>:<base64_ciphertext>"

const ENC_PREFIX = "enc:v1:";
const _KEY_CACHE = new Map();

function bytesToB64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(secretMaterial, usages) {
  const raw = String(secretMaterial || "").trim();
  if (!raw) return null;
  const cacheKey = raw + "|" + usages.join(",");
  const hit = _KEY_CACHE.get(cacheKey);
  if (hit) return hit;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  const key = await crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, usages);
  if (_KEY_CACHE.size > 20) _KEY_CACHE.clear();
  _KEY_CACHE.set(cacheKey, key);
  return key;
}

export async function encryptSecret(plain, env) {
  const text = String(plain == null ? "" : plain);
  if (!text) return "";
  if (text.startsWith(ENC_PREFIX)) return text;
  const mat = String((env && (env.SAAS_ENC_KEY || env.META_APP_SECRET)) || "").trim();
  if (!mat) return text;
  const key = await deriveAesKey(mat, ["encrypt"]);
  if (!key) return text;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text));
  return ENC_PREFIX + bytesToB64(iv) + ":" + bytesToB64(new Uint8Array(ct));
}

export async function decryptSecret(stored, env) {
  const val = String(stored == null ? "" : stored);
  if (!val || !val.startsWith(ENC_PREFIX)) return val;
  const parts = val.slice(ENC_PREFIX.length).split(":");
  if (parts.length !== 2) return "";
  const candidates = [];
  if (env && env.SAAS_ENC_KEY) candidates.push(String(env.SAAS_ENC_KEY).trim());
  if (env && env.META_APP_SECRET) candidates.push(String(env.META_APP_SECRET).trim());
  for (const mat of candidates) {
    if (!mat) continue;
    try {
      const key = await deriveAesKey(mat, ["decrypt"]);
      if (!key) continue;
      const iv = b64ToBytes(parts[0]);
      const ct = b64ToBytes(parts[1]);
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
      return new TextDecoder().decode(pt);
    } catch (e) {}
  }
  return "";
}
