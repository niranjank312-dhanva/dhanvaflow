import {
  engineHandleRequest,
  engineScheduled,
  engineEnsureSchema,
  engineProcessWebhook,
  engineRunBroadcastStep,
  engineTriggerStoreAction,
  installIndustryPack,
  pushStatic,
  pushNotifyAll,
  getSplitBundle,
  jsBundleRes,
  INTERNAL_REQS,
  passwordHash,
  passwordVerify,
  sha256,
  now,
  APP,
  DESIGN_HTML
} from "./engine.js";
import {
  ALL_TABS,
  renderLoginHtml,
  renderLegalHtml,
  renderLockedHtml,
  renderMasterHtml,
  injectClientHtml
} from "./master-ui.js";
import { INDUSTRY_PACKS, publicIndustrySummary } from "./industry-packs.js";
import { encryptSecret, decryptSecret } from "./crypto-utils.js";
import {
  COURIER_PARTNERS,
  buildCarrierTrackUrl,
  courierStageLabel,
  parseCourierWebhookPayload,
  defaultAutoNotifyCfg,
  buildCourierAlertText,
  testAndLoginPartner
} from "./courier-hub.js";
import {
  WEBSITE_THEMES,
  COMMUNITY_FREE_THEMES,
  extractGdriveFolderId,
  toGdriveImgUrls,
  toVideoEmbed,
  resolveTenantSite,
  renderClientSiteHtml,
  INDUSTRY_SITE_PRESETS
} from "./client-site.js";

const MASTER_SCHEMA = `
CREATE TABLE IF NOT EXISTS tenants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  business_name TEXT NOT NULL,
  owner_name TEXT,
  phone TEXT,
  email TEXT,
  db_binding TEXT NOT NULL UNIQUE,
  r2_prefix TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  plan_name TEXT NOT NULL DEFAULT 'Business CRM',
  billing_cycle TEXT NOT NULL DEFAULT 'monthly',
  monthly_fee REAL NOT NULL DEFAULT 999,
  expires_at INTEGER NOT NULL DEFAULT 0,
  enabled_tabs TEXT NOT NULL DEFAULT '{}',
  allowed_packs TEXT NOT NULL DEFAULT '[]',
  industry TEXT NOT NULL DEFAULT '',
  website_json TEXT NOT NULL DEFAULT '{}',
  store_cfg_json TEXT NOT NULL DEFAULT '{}',
  custom_domain TEXT NOT NULL DEFAULT '',
  limits_json TEXT NOT NULL DEFAULT '{}',
  trial_cust_limit INTEGER NOT NULL DEFAULT 100,
  meta_verify_token TEXT,
  meta_app_secret TEXT,
  razorpay_sub_id TEXT,
  razorpay_sub_status TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS saas_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER NOT NULL DEFAULT 0,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'client_admin',
  active INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS saas_sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  tenant_id INTEGER NOT NULL DEFAULT 0,
  device_type TEXT NOT NULL DEFAULT 'web',
  device_fp TEXT NOT NULL DEFAULT '',
  last_seen_at INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS saas_autopay_cfg (
  id INTEGER PRIMARY KEY CHECK(id=1),
  razorpay_key_id TEXT,
  razorpay_key_secret TEXT,
  razorpay_webhook_secret TEXT,
  gstin TEXT DEFAULT '33BQHPL4753K1ZL',
  plans_json TEXT DEFAULT '{}',
  require_autopay_trial INTEGER NOT NULL DEFAULT 1,
  fcm_service_account TEXT,
  apk_r2_key TEXT,
  apk_updated_at INTEGER NOT NULL DEFAULT 0,
  meta_app_id TEXT,
  meta_app_secret TEXT,
  meta_config_id TEXT,
  meta_verify_token TEXT,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS meta_phone_routes (
  phone_number_id TEXT PRIMARY KEY,
  waba_id TEXT NOT NULL DEFAULT '',
  tenant_id INTEGER NOT NULL,
  is_coexistence INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS saas_payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER NOT NULL,
  razorpay_payment_id TEXT UNIQUE,
  razorpay_sub_id TEXT,
  amount REAL NOT NULL DEFAULT 0,
  currency TEXT DEFAULT 'INR',
  status TEXT,
  raw_json TEXT,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS saas_trial_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_name TEXT NOT NULL,
  owner_name TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  industry TEXT NOT NULL,
  plan_name TEXT,
  billing_cycle TEXT NOT NULL DEFAULT 'monthly',
  monthly_fee REAL DEFAULT 999,
  notes TEXT,
  password_hash TEXT,
  autopay_verified INTEGER NOT NULL DEFAULT 0,
  razorpay_sub_id TEXT,
  razorpay_payment_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  tenant_id INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS store_webhook_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER NOT NULL,
  platform TEXT NOT NULL,
  event_name TEXT NOT NULL,
  customer_phone TEXT,
  customer_name TEXT,
  order_ref TEXT,
  amount TEXT,
  status TEXT NOT NULL,
  detail TEXT,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS courier_connections (
  tenant_id INTEGER NOT NULL,
  partner_id TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1,
  creds_json TEXT NOT NULL DEFAULT '{}',
  auto_notify_json TEXT NOT NULL DEFAULT '{}',
  last_test_ok INTEGER NOT NULL DEFAULT 0,
  last_test_msg TEXT,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (tenant_id, partner_id)
);
CREATE TABLE IF NOT EXISTS courier_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER NOT NULL,
  partner_id TEXT NOT NULL,
  sub_carrier TEXT,
  awb TEXT,
  order_ref TEXT,
  customer_phone TEXT,
  customer_name TEXT,
  norm_status TEXT NOT NULL,
  raw_status TEXT,
  location TEXT,
  tracking_url TEXT,
  notify_status TEXT,
  detail TEXT,
  created_at INTEGER NOT NULL
);
`;

let masterReady = null;
function ensureMaster(env) {
  if (!masterReady) {
    masterReady = (async () => {
      const stmts = MASTER_SCHEMA.split(";").map(s => s.trim()).filter(Boolean);
      for (const s of stmts) await env.MASTER_DB.prepare(s).run();
      const tCols = ((await env.MASTER_DB.prepare("PRAGMA table_info(tenants)").all()).results || []).map(c => c.name);
      if (!tCols.includes("allowed_packs")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN allowed_packs TEXT NOT NULL DEFAULT '[]'").run();
      }
      if (!tCols.includes("trial_cust_limit")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN trial_cust_limit INTEGER NOT NULL DEFAULT 100").run();
      }
      if (!tCols.includes("billing_cycle")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN billing_cycle TEXT NOT NULL DEFAULT 'monthly'").run();
      }
      if (!tCols.includes("industry")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN industry TEXT NOT NULL DEFAULT ''").run();
      }
      if (!tCols.includes("website_json")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN website_json TEXT NOT NULL DEFAULT '{}'").run();
      }
      if (!tCols.includes("store_cfg_json")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN store_cfg_json TEXT NOT NULL DEFAULT '{}'").run();
      }
      if (!tCols.includes("custom_domain")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN custom_domain TEXT NOT NULL DEFAULT ''").run();
      }
      if (!tCols.includes("limits_json")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN limits_json TEXT NOT NULL DEFAULT '{}'").run();
      }
      if (!tCols.includes("courier_webhook_key")) {
        await env.MASTER_DB.prepare("ALTER TABLE tenants ADD COLUMN courier_webhook_key TEXT NOT NULL DEFAULT ''").run();
      }
      const sCols = ((await env.MASTER_DB.prepare("PRAGMA table_info(saas_sessions)").all()).results || []).map(c => c.name);
      if (!sCols.includes("device_type")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_sessions ADD COLUMN device_type TEXT NOT NULL DEFAULT 'web'").run();
      }
      if (!sCols.includes("device_fp")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_sessions ADD COLUMN device_fp TEXT NOT NULL DEFAULT ''").run();
      }
      if (!sCols.includes("last_seen_at")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_sessions ADD COLUMN last_seen_at INTEGER NOT NULL DEFAULT 0").run();
      }
      const trCols = ((await env.MASTER_DB.prepare("PRAGMA table_info(saas_trial_requests)").all()).results || []).map(c => c.name);
      if (!trCols.includes("billing_cycle")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN billing_cycle TEXT NOT NULL DEFAULT 'monthly'").run();
      }
      if (!trCols.includes("password_hash")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN password_hash TEXT").run();
      }
      if (!trCols.includes("monthly_fee")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN monthly_fee REAL DEFAULT 999").run();
      }
      if (!trCols.includes("autopay_verified")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN autopay_verified INTEGER NOT NULL DEFAULT 0").run();
      }
      if (!trCols.includes("razorpay_sub_id")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN razorpay_sub_id TEXT").run();
      }
      if (!trCols.includes("razorpay_payment_id")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_trial_requests ADD COLUMN razorpay_payment_id TEXT").run();
      }
      const apCols = ((await env.MASTER_DB.prepare("PRAGMA table_info(saas_autopay_cfg)").all()).results || []).map(c => c.name);
      if (!apCols.includes("require_autopay_trial")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN require_autopay_trial INTEGER NOT NULL DEFAULT 1").run();
      }
      if (!apCols.includes("fcm_service_account")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN fcm_service_account TEXT").run();
      }
      if (!apCols.includes("apk_r2_key")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN apk_r2_key TEXT").run();
      }
      if (!apCols.includes("apk_updated_at")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN apk_updated_at INTEGER NOT NULL DEFAULT 0").run();
      }
      if (!apCols.includes("meta_app_id")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN meta_app_id TEXT").run();
      }
      if (!apCols.includes("meta_app_secret")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN meta_app_secret TEXT").run();
      }
      if (!apCols.includes("meta_config_id")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN meta_config_id TEXT").run();
      }
      if (!apCols.includes("meta_verify_token")) {
        await env.MASTER_DB.prepare("ALTER TABLE saas_autopay_cfg ADD COLUMN meta_verify_token TEXT").run();
      }
    })().catch(e => { masterReady = null; throw e; });
  }
  return masterReady;
}

function jres(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: Object.assign({ "content-type": "application/json; charset=utf-8" }, headers)
  });
}

function hres(htmlStr, status = 200, headers = {}) {
  return new Response(htmlStr, {
    status,
    headers: Object.assign({ "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }, headers)
  });
}

function normHost(raw) {
  return String(raw || "").trim().toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0].split(":")[0]
    .replace(/^www\./, "")
    .replace(/[^a-z0-9.-]/g, "");
}

async function handlePublicSiteLead(env, ctx, siteTenant, base, request) {
  const b = await request.json().catch(() => ({}));
  const cname = String(b.name || "").trim().slice(0, 80);
  const rawPhone = String(b.phone || "").replace(/\D+/g, "");
  const pkg = String(b.package_name || "Inquiry").trim().slice(0, 120);
  const evDate = String(b.event_date || "").trim().slice(0, 40);
  const notes = String(b.notes || "").trim().slice(0, 500);
  if (!cname || rawPhone.length < 10) return jres({ error: "Name and 10-digit WhatsApp number are required" }, 400);
  const waId = rawPhone.length === 10 && /^[6-9]/.test(rawPhone) ? "91" + rawPhone : rawPhone;
  const apCfg = await getAutoPayCfg(env);
  const tEnv = buildTenantEnv(env, siteTenant, base, apCfg);
  await engineEnsureSchema(tEnv);
  const ts = now();
  let cust = await tEnv.DB.prepare("SELECT id,name FROM customers WHERE wa_id=?").bind(waId).first();
  if (!cust) {
    await tEnv.DB.prepare("INSERT INTO customers(wa_id,name,mobile,opted_in,opt_in_at,created_at,updated_at) VALUES(?,?,?,1,?,?,?)")
      .bind(waId, cname, waId, ts, ts, ts).run();
    cust = await tEnv.DB.prepare("SELECT id,name FROM customers WHERE wa_id=?").bind(waId).first();
  } else if (!cust.name && cname) {
    await tEnv.DB.prepare("UPDATE customers SET name=?,mobile=?,updated_at=? WHERE id=?").bind(cname, waId, ts, cust.id).run();
  }
  const numRow = await tEnv.DB.prepare("SELECT phone_number_id FROM whatsapp_numbers WHERE active=1 ORDER BY id LIMIT 1").first();
  const pid = String((numRow && numRow.phone_number_id) || "website");
  let conv = await tEnv.DB.prepare("SELECT id FROM conversations WHERE customer_id=? AND source_phone_number_id=?").bind(cust.id, pid).first();
  if (!conv) {
    await tEnv.DB.prepare("INSERT INTO conversations(customer_id,source_phone_number_id,last_customer_message_at,last_message_at,unread_count,created_at,updated_at) VALUES(?,?,?,?,1,?,?)")
      .bind(cust.id, pid, ts, ts, ts, ts).run();
    conv = await tEnv.DB.prepare("SELECT id FROM conversations WHERE customer_id=? AND source_phone_number_id=?").bind(cust.id, pid).first();
  } else {
    await tEnv.DB.prepare("UPDATE conversations SET last_customer_message_at=?,last_message_at=?,unread_count=unread_count+1,updated_at=? WHERE id=?")
      .bind(ts, ts, ts, conv.id).run();
  }
  const summary = "[Website Inquiry] " + pkg + (evDate ? (" | Date: " + evDate) : "") + (notes ? (" | " + notes) : "");
  await tEnv.DB.prepare("INSERT INTO messages(conversation_id,wa_message_id,direction,type,body,status,timestamp,automated,created_at) VALUES(?,?,'in','text',?,'received',?,0,?)")
    .bind(conv.id, "web_" + crypto.randomUUID(), summary, ts, ts).run();
  try {
    const p = pushNotifyAll(tEnv, { title: "Website Lead: " + cname, body: pkg + (evDate ? (" (" + evDate + ")") : ""), chat: conv.id, tag: "web-lead-" + conv.id });
    if (ctx && ctx.waitUntil) ctx.waitUntil(p);
  } catch (e) {}
  const siteInfo = resolveTenantSite(siteTenant);
  const bizPhone = siteInfo.phone ? (siteInfo.phone.length === 10 && /^[6-9]/.test(siteInfo.phone) ? "91" + siteInfo.phone : siteInfo.phone) : "";
  const waText = encodeURIComponent("Hi " + siteInfo.business_name + ", I am " + cname + ". Interested in: " + pkg + (evDate ? (" on " + evDate) : "") + (notes ? (" (" + notes + ")") : ""));
  const waUrl = bizPhone ? ("https://wa.me/" + bizPhone + "?text=" + waText) : "";
  return jres({ ok: true, wa_url: waUrl });
}

function getBaseAndInnerPath(pathname) {
  if (pathname === "/bot" || pathname === "/bot/") return { base: "/bot", inner: "/" };
  if (pathname.startsWith("/bot/")) return { base: "/bot", inner: pathname.slice(4) || "/" };
  return { base: "", inner: pathname || "/" };
}

function parseCookies(request) {
  const out = {};
  for (const part of (request.headers.get("cookie") || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

async function getSaasAuth(request, env) {
  const raw = parseCookies(request).pv_saas_session;
  if (!raw) return null;
  const id = await sha256(raw);
  const tNow = now();
  const row = await env.MASTER_DB.prepare(
    "SELECT u.*, s.expires_at AS sess_exp, s.last_seen_at AS sess_seen FROM saas_sessions s JOIN saas_users u ON u.id=s.user_id WHERE s.id=? AND s.expires_at>? AND u.active=1"
  ).bind(id, tNow).first();
  if (!row) return null;
  if (tNow - Number(row.sess_seen || 0) > 60) {
    try { await env.MASTER_DB.prepare("UPDATE saas_sessions SET last_seen_at=? WHERE id=?").bind(tNow, id).run(); } catch (e) {}
  }
  let tenant = null;
  if (Number(row.tenant_id) > 0) {
    tenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE id=?").bind(Number(row.tenant_id)).first();
  }
  return { user: row, tenant };
}

function defaultLimitsForPlan(planName) {
  const pl = String(planName || "").toLowerCase();
  if (pl.includes("autopilot")) {
    return { max_numbers: 2, max_flows: 5, max_total_devices: 5, max_web: 5, max_mobile: 5, strict_split: false, extra_seats: 0 };
  }
  if (pl.includes("business") || pl.includes("growth")) {
    return { max_numbers: 2, max_flows: 3, max_total_devices: 3, max_web: 3, max_mobile: 3, strict_split: false, extra_seats: 0 };
  }
  return { max_numbers: 1, max_flows: 1, max_total_devices: 2, max_web: 1, max_mobile: 1, strict_split: true, extra_seats: 0 };
}

function getTenantLimits(tenant) {
  const base = defaultLimitsForPlan(tenant && tenant.plan_name);
  let custom = {};
  try { custom = JSON.parse((tenant && tenant.limits_json) || "{}"); } catch (e) {}
  const extraSeats = Math.max(0, Math.min(50, Number(custom.extra_seats || 0)));
  const maxNumbers = Math.max(1, Number(custom.max_numbers) || base.max_numbers);
  const maxFlows = Math.max(1, Number(custom.max_flows) || base.max_flows);
  const baseTotal = Math.max(1, Number(custom.max_total_devices) || base.max_total_devices);
  const baseWeb = Math.max(1, Number(custom.max_web) || base.max_web);
  const baseMob = Math.max(1, Number(custom.max_mobile) || base.max_mobile);
  return {
    max_numbers: maxNumbers,
    max_flows: maxFlows,
    extra_seats: extraSeats,
    strict_split: base.strict_split && extraSeats === 0,
    max_total_devices: baseTotal + extraSeats,
    max_web: baseWeb + extraSeats,
    max_mobile: baseMob + extraSeats
  };
}

async function detectDeviceMeta(request, bodyDeviceId) {
  const ua = String(request.headers.get("user-agent") || "");
  const isMob = /DhanvaFlowApp|PVBotCRMApp|PVFramesApp|Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const rawFp = String(bodyDeviceId || "").trim() || ua.slice(0, 180);
  const fp = (await sha256(rawFp || "unknown")).slice(0, 24);
  return { device_type: isMob ? "mobile" : "web", device_fp: fp };
}

function isTenantActive(t) {
  if (!t) return false;
  if (String(t.status || "") === "suspended") return false;
  if (Number(t.expires_at || 0) > 0 && now() > Number(t.expires_at)) return false;
  return true;
}

const TRIAL_CUST_LIMIT_DEFAULT = 100;
function isTrialSendBlockedPath(innerPath, method) {
  if (method !== "POST") return false;
  if (/^\/api\/conversations\/\d+\/(messages|send-address-form|send-cod-confirm|send-size-ref|send-catalog)$/.test(innerPath)) return true;
  if (innerPath === "/api/broadcasts" || /^\/api\/broadcasts\/\d+\/run$/.test(innerPath)) return true;
  if ([
    "/api/tracking/send-template",
    "/api/agent/drafts/send",
    "/api/studio/send",
    "/api/social/send",
    "/api/shop/admin/carts/send",
    "/api/ai-image/send-held",
    "/api/ai-image/resend",
    "/api/ai-image/edit-resend",
    "/api/scheduled-sends"
  ].includes(innerPath)) return true;
  return false;
}
async function getTrialUsage(env, tenant) {
  const isTrial = String((tenant && tenant.status) || "") === "trial";
  const limit = Math.max(1, Number((tenant && tenant.trial_cust_limit) || TRIAL_CUST_LIMIT_DEFAULT));
  if (!isTrial || !tenant) return { isTrial: false, count: 0, limit, locked: false };
  let count = 0;
  try {
    const tEnv = buildTenantEnv(env, tenant, "");
    await engineEnsureSchema(tEnv);
    const row = await tEnv.DB.prepare("SELECT COUNT(*) AS n FROM customers").first();
    count = Number((row && row.n) || 0);
  } catch (e) {}
  return { isTrial: true, count, limit, locked: count >= limit };
}

function slotBindings(env) {
  const list = [];
  for (let i = 1; i <= 99; i++) {
    const k = "C" + String(i).padStart(2, "0");
    if (env[k] && typeof env[k].prepare === "function") list.push(k);
  }
  return list;
}

async function getTenantBroadcastHealth(env, tenant, autoPause = false) {
  let tabs = {};
  try { tabs = JSON.parse((tenant && tenant.enabled_tabs) || "{}"); } catch (e) {}
  let broadcastOn = tabs.broadcast !== false;
  let sent = 0, failed = 0, runs = 0, spamHits = 0, autoPaused = false;
  try {
    const db = env[tenant.db_binding];
    if (db) {
      const b = await db.prepare("SELECT COALESCE(SUM(sent),0) AS sent, COALESCE(SUM(failed),0) AS failed, COUNT(*) AS runs FROM broadcasts").first();
      sent = Number((b && b.sent) || 0);
      failed = Number((b && b.failed) || 0);
      runs = Number((b && b.runs) || 0);
      const sp = await db.prepare(
        "SELECT COUNT(*) AS hits FROM broadcast_recipients WHERE status='failed' AND (error LIKE '%131049%' OR error LIKE '%131026%' OR error LIKE '%368%' OR LOWER(COALESCE(error,'')) LIKE '%spam%' OR LOWER(COALESCE(error,'')) LIKE '%blocked%' OR LOWER(COALESCE(error,'')) LIKE '%restrict%')"
      ).first();
      spamHits = Number((sp && sp.hits) || 0);
    }
  } catch (e) {}
  const total = sent + failed;
  const failRate = total > 0 ? Math.round((failed * 1000) / total) / 10 : 0;
  const spamRisk = (failed >= 5 && failRate > 25) || spamHits > 0;
  if (autoPause && broadcastOn && ((failed >= 20 && failRate > 25) || spamHits >= 5)) {
    try {
      tabs.broadcast = false;
      const newTabs = JSON.stringify(tabs);
      await env.MASTER_DB.prepare("UPDATE tenants SET enabled_tabs=?,updated_at=? WHERE id=?").bind(newTabs, now(), tenant.id).run();
      tenant.enabled_tabs = newTabs;
      broadcastOn = false;
      autoPaused = true;
    } catch (e) {}
  }
  return { sent, failed, runs, fail_rate: failRate, spam_hits: spamHits, spam_risk: spamRisk, broadcast_on: broadcastOn, auto_paused: autoPaused };
}

function tenantR2Proxy(rawR2, prefix) {
  if (!rawR2 || !prefix) return rawR2;
  const p = prefix.endsWith("/") ? prefix : prefix + "/";
  const fullKey = k => {
    const s = String(k || "").replace(/^\/+/, "");
    return s.startsWith(p) ? s : (p + s);
  };
  return {
    get: (key, opts) => rawR2.get(fullKey(key), opts),
    head: key => rawR2.head(fullKey(key)),
    put: (key, value, opts) => rawR2.put(fullKey(key), value, opts),
    delete: keys => Array.isArray(keys) ? rawR2.delete(keys.map(fullKey)) : rawR2.delete(fullKey(keys)),
    list: async (opts = {}) => {
      const res = await rawR2.list(Object.assign({}, opts, { prefix: p + String(opts.prefix || "") }));
      if (res && Array.isArray(res.objects)) {
        res.objects = res.objects.map(o => Object.assign({}, o, { key: o.key.startsWith(p) ? o.key.slice(p.length) : o.key }));
      }
      return res;
    }
  };
}

async function getTenantR2Stats(env, tenant) {
  const plan = String((tenant && tenant.plan_name) || "").toLowerCase();
  const quotaMb = plan.includes("autopilot") ? 15360 : (plan.includes("business") ? 5120 : 1024);
  const quotaBytes = quotaMb * 1024 * 1024;
  if (!env.MEDIA || !tenant || !tenant.slug) return { bytes: 0, objects: 0, quota_bytes: quotaBytes, quota_mb: quotaMb, pct: 0 };
  const prefix = String(tenant.r2_prefix || ("tenants/" + tenant.slug + "/"));
  try {
    const res = await env.MEDIA.list({ prefix, limit: 1000 });
    const objs = (res && res.objects) || [];
    let bytes = 0;
    for (const o of objs) bytes += Number(o.size || 0);
    return {
      bytes,
      objects: objs.length,
      truncated: !!(res && res.truncated),
      quota_bytes: quotaBytes,
      quota_mb: quotaMb,
      pct: Math.min(100, Math.round((bytes / quotaBytes) * 100))
    };
  } catch (e) {
    return { bytes: 0, objects: 0, quota_bytes: quotaBytes, quota_mb: quotaMb, pct: 0 };
  }
}

function buildTenantEnv(env, tenant, base, apCfg = null) {
  const db = env[tenant.db_binding];
  if (!db) throw new Error("Database slot " + tenant.db_binding + " is not bound");
  return Object.assign({}, env, {
    DB: db,
    MEDIA: tenantR2Proxy(env.MEDIA, tenant.r2_prefix || ("tenants/" + tenant.slug + "/")),
    __TENANT_SLUG: tenant.slug,
    __TENANT_NAME: tenant.business_name || "",
    __TENANT_PUBLIC_URL: tenant.custom_domain ? ("https://" + tenant.custom_domain) : ("https://priyavisuals.shop" + (base || "") + "/s/" + tenant.slug),
    __SAAS_BASE: base || "",
    __SKIP_SHOP_HOST: true,
    __PUBLIC_MEDIA_PREFIX: (base || "") + "/media/pub/" + tenant.slug + "/",
    FCM_SERVICE_ACCOUNT: (apCfg && apCfg.fcm_service_account) || env.FCM_SERVICE_ACCOUNT || "",
    RAZORPAY_KEY_ID: (apCfg && apCfg.razorpay_key_id) || env.RAZORPAY_KEY_ID || "",
    RAZORPAY_KEY_SECRET: (apCfg && apCfg.razorpay_key_secret) || env.RAZORPAY_KEY_SECRET || "",
    META_VERIFY_TOKEN: tenant.meta_verify_token || ("pvbot_" + tenant.slug),
    META_APP_SECRET: String(tenant.meta_app_secret || "").trim(),
    META_TECH_APP_ID: (apCfg && apCfg.meta_app_id) || "",
    META_TECH_APP_SECRET: (apCfg && apCfg.meta_app_secret) || "",
    META_TECH_CONFIG_ID: (apCfg && apCfg.meta_config_id) || "",
    META_TECH_VERIFY_TOKEN: (apCfg && apCfg.meta_verify_token) || "dhanvaflow_meta_verify"
  });
}

const API_TAB_RULES = [
  ["/api/flows", "automations"],
  ["/api/templates", "templates"],
  ["/api/waba", "templates"],
  ["/api/broadcasts", "broadcast"],
  ["/api/conversations", "inbox"],
  ["/api/manual-followups", "manual"],
  ["/api/social", "sinbox"],
  ["/api/customers", "customers"],
  ["/api/tracking", "tracking"],
  ["/api/indiapost", "tracking"],
  ["/api/gallery", "gallery"],
  ["/api/ai-image", "gallery"],
  ["/api/numbers", "numbers"],
  ["/api/cod", "codlabel"],
  ["/api/billing", "billing"],
  ["/api/app-sale", "appsale"],
  ["/api/ads", "ads"],
  ["/api/ai-usage", "aiuse"],
  ["/api/custom-templates", "customtemplates"],
  ["/api/frame-designs", "customtemplates"],
  ["/api/shop/admin", "shop"],
  ["/api/shop/products", "shop"],
  ["/api/shop/collections", "shop"],
  ["/api/shop/orders", "shoporders"],
  ["/api/agent", "agent"],
  ["/api/settings", "settings"]
];

function tenantCanAccessApi(tenant, innerPath) {
  let tabs = {};
  try { tabs = JSON.parse(tenant.enabled_tabs || "{}"); } catch (e) {}
  for (const [prefix, tabId] of API_TAB_RULES) {
    if (innerPath === prefix || innerPath.startsWith(prefix + "/")) {
      return tabs[tabId] !== false;
    }
  }
  return true;
}

async function hmacSha256Hex(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function hmacSha256Base64(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(secret || "")),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(String(message || "")));
  let bin = "";
  for (const b of new Uint8Array(sig)) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function parseGdriveLinksText(rawText, albumName = "Portfolio") {
  const lines = String(rawText || "").split(/[\r\n,;]+/).map(x => x.trim()).filter(Boolean);
  const out = [];
  const seen = new Set();
  const album = String(albumName || "Portfolio").trim().slice(0, 40) || "Portfolio";
  for (const line of lines) {
    const parts = line.split("|").map(s => s.trim());
    const link = parts[0] || "";
    const cap = parts[1] || "";
    const alb = parts[2] || album;
    const imgs = toGdriveImgUrls(link, 900);
    if (!imgs) continue;
    const dedupKey = imgs.id || imgs.thumb;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);
    out.push({ id: imgs.id || "", url: imgs.thumb, thumb: imgs.thumb, fallback: imgs.fallback, album: alb.slice(0, 40), caption: cap.slice(0, 140) });
    if (out.length >= 60) break;
  }
  return out;
}

export async function fetchPublicGdriveFolderImages(folderUrl, albumName = "Portfolio", apiKey = "") {
  const folderId = extractGdriveFolderId(folderUrl);
  if (!folderId) throw new Error("Paste a valid Google Drive Folder link (drive.google.com/drive/folders/...)");
  const out = [];
  const seen = new Set();
  const album = String(albumName || "Portfolio").trim().slice(0, 40) || "Portfolio";
  const push = (id, name = "") => {
    const fid = String(id || "").trim();
    if (!fid || seen.has(fid) || out.length >= 60) return;
    seen.add(fid);
    const imgs = toGdriveImgUrls(fid, 900);
    if (!imgs) return;
    out.push({
      id: fid,
      url: imgs.thumb,
      thumb: imgs.thumb,
      fallback: imgs.fallback,
      album,
      caption: String(name || "").replace(/\.[a-z0-9]{2,5}$/i, "").trim().slice(0, 120)
    });
  };
  if (apiKey) {
    try {
      const q = encodeURIComponent(`'${folderId}' in parents and mimeType contains 'image/' and trashed=false`);
      const u = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)&pageSize=60&key=${encodeURIComponent(apiKey)}`;
      const r = await fetch(u);
      if (r.ok) {
        const d = await r.json().catch(() => ({}));
        if (Array.isArray(d.files)) d.files.forEach(f => push(f.id, f.name));
      }
    } catch (e) {}
  }
  if (!out.length) {
    const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#grid`;
    const r = await fetch(embedUrl, { headers: { "user-agent": "Mozilla/5.0 (compatible; DhanvaFlow/1.0)" } });
    if (!r.ok) {
      throw new Error("Could not read Drive folder (HTTP " + r.status + "). Set folder sharing to 'Anyone with the link -> Viewer'.");
    }
    const html = await r.text();
    const blockRe = /id="entry-([A-Za-z0-9_-]{20,60})"[\s\S]*?<a[^>]+href="([^"]+)"[\s\S]*?class="flip-entry-title"[^>]*>([^<]*)</g;
    let m;
    while ((m = blockRe.exec(html)) && out.length < 60) {
      if (/\/folders\//i.test(m[2])) continue;
      push(m[1], m[3]);
    }
    if (!out.length) {
      const linkRe = /(?:\/file\/d\/|open\?id=|lh\d\.googleusercontent\.com\/d\/)([A-Za-z0-9_-]{20,60})/g;
      let lm;
      while ((lm = linkRe.exec(html)) && out.length < 60) push(lm[1], "");
    }
  }
  return { folderId, items: out };
}

export function parseVideoLinksText(rawText, category = "Highlights") {
  const lines = String(rawText || "").split(/[\r\n]+/).map(x => x.trim()).filter(Boolean);
  const out = [];
  const seen = new Set();
  const cat = String(category || "Highlights").trim().slice(0, 50) || "Highlights";
  for (const line of lines) {
    const parts = line.split("|").map(s => s.trim());
    const link = parts[0] || "";
    const title = parts[1] || "Work Video";
    const rowCat = parts[2] || cat;
    const emb = toVideoEmbed(link);
    if (!emb) continue;
    const key = emb.id || emb.src || link;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: emb.id || "", kind: emb.kind, url: link.slice(0, 320), embedUrl: emb.embedUrl, src: emb.src, title: title.slice(0, 120), category: rowCat.slice(0, 50) });
    if (out.length >= 60) break;
  }
  return out;
}

export async function fetchPublicGdriveFolderVideos(folderUrl, category = "Highlights", apiKey = "") {
  const folderId = extractGdriveFolderId(folderUrl);
  if (!folderId) throw new Error("Paste a valid Google Drive Folder link (drive.google.com/drive/folders/...)");
  const out = [];
  const seen = new Set();
  const cat = String(category || "Highlights").trim().slice(0, 50) || "Highlights";
  const push = (id, name = "") => {
    const fid = String(id || "").trim();
    if (!fid || seen.has(fid) || out.length >= 60) return;
    seen.add(fid);
    const emb = toVideoEmbed(fid);
    if (!emb) return;
    out.push({
      id: fid,
      kind: "gdrive",
      url: `https://drive.google.com/file/d/${fid}/view`,
      embedUrl: emb.embedUrl,
      src: "",
      title: String(name || "Showcase Video").replace(/\.[a-z0-9]{2,5}$/i, "").trim().slice(0, 120) || "Showcase Video",
      category: cat
    });
  };
  if (apiKey) {
    try {
      const q = encodeURIComponent(`'${folderId}' in parents and mimeType contains 'video/' and trashed=false`);
      const u = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)&pageSize=60&key=${encodeURIComponent(apiKey)}`;
      const r = await fetch(u);
      if (r.ok) {
        const d = await r.json().catch(() => ({}));
        if (Array.isArray(d.files)) d.files.forEach(f => push(f.id, f.name));
      }
    } catch (e) {}
  }
  if (!out.length) {
    const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#grid`;
    const r = await fetch(embedUrl, { headers: { "user-agent": "Mozilla/5.0 (compatible; DhanvaFlow/1.0)" } });
    if (!r.ok) throw new Error("Could not read Drive video folder (HTTP " + r.status + "). Set folder sharing to 'Anyone with the link -> Viewer'.");
    const html = await r.text();
    const blockRe = /id="entry-([A-Za-z0-9_-]{20,60})"[\s\S]*?<a[^>]+href="([^"]+)"[\s\S]*?class="flip-entry-title"[^>]*>([^<]*)</g;
    let m;
    while ((m = blockRe.exec(html)) && out.length < 60) {
      if (/\/folders\//i.test(m[2])) continue;
      push(m[1], m[3]);
    }
  }
  return { folderId, items: out };
}

function defaultStoreCfg(secretKey = "") {
  return {
    secret_key: secretKey || crypto.randomUUID().replace(/-/g, "").slice(0, 24),
    shopify: {
      enabled: true,
      webhook_secret: "",
      events: {
        order_create: { action: "text", text: "Hi {{name}}! Thank you for your order #{{order_id}} ({{items}} • {{total}}) with {{business}}. We'll update you once shipped!", template_name: "", flow_id: 0 },
        order_fulfilled: { action: "text", text: "Great news {{name}}! Your order #{{order_id}} is shipped via {{carrier}} ({{tracking_number}}). Track: {{tracking_url}}", template_name: "", flow_id: 0 },
        checkout_abandoned: { action: "off", text: "Hi {{name}}, you left {{items}} in your cart at {{business}}! Need help finishing your order? Reply here.", template_name: "", flow_id: 0 }
      }
    },
    woocommerce: {
      enabled: true,
      webhook_secret: "",
      events: {
        order_created: { action: "text", text: "Hi {{name}}! Order #{{order_id}} ({{items}} • {{total}}) is confirmed with {{business}}. Thank you!", template_name: "", flow_id: 0 },
        order_completed: { action: "text", text: "Hi {{name}}! Order #{{order_id}} update: {{status}}. {{tracking_url}}", template_name: "", flow_id: 0 }
      }
    },
    custom: {
      enabled: true,
      events: {
        lead_or_order: { action: "text", text: "Hi {{name}}! Thanks for reaching out to {{business}} regarding {{items}}. Our team will assist you right away.", template_name: "", flow_id: 0 }
      }
    }
  };
}

export function normalizeStoreCfg(raw, autoCreateSecret = false) {
  let src = {};
  if (typeof raw === "string") {
    try { src = JSON.parse(raw || "{}"); } catch (e) { src = {}; }
  } else if (raw && typeof raw === "object") {
    src = raw;
  }
  const def = defaultStoreCfg(String(src.secret_key || "").trim() || (autoCreateSecret ? undefined : ""));
  const cleanEv = (inEv, fallbackEv) => {
    const e = (inEv && typeof inEv === "object") ? inEv : {};
    const act = ["off", "text", "template", "flow"].includes(String(e.action || "").toLowerCase()) ? String(e.action).toLowerCase() : fallbackEv.action;
    return {
      action: act,
      text: String(e.text !== undefined ? e.text : fallbackEv.text).slice(0, 1500),
      template_name: String(e.template_name || "").trim().slice(0, 100),
      flow_id: Math.max(0, Number(e.flow_id) || 0)
    };
  };
  const sIn = (src.shopify && typeof src.shopify === "object") ? src.shopify : {};
  const wIn = (src.woocommerce && typeof src.woocommerce === "object") ? src.woocommerce : {};
  const cIn = (src.custom && typeof src.custom === "object") ? src.custom : {};
  return {
    secret_key: String(src.secret_key || def.secret_key).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48),
    shopify: {
      enabled: sIn.enabled !== undefined ? Boolean(sIn.enabled) : true,
      webhook_secret: String(sIn.webhook_secret || "").trim().slice(0, 160),
      events: {
        order_create: cleanEv(sIn.events && sIn.events.order_create, def.shopify.events.order_create),
        order_fulfilled: cleanEv(sIn.events && sIn.events.order_fulfilled, def.shopify.events.order_fulfilled),
        checkout_abandoned: cleanEv(sIn.events && sIn.events.checkout_abandoned, def.shopify.events.checkout_abandoned)
      }
    },
    woocommerce: {
      enabled: wIn.enabled !== undefined ? Boolean(wIn.enabled) : true,
      webhook_secret: String(wIn.webhook_secret || "").trim().slice(0, 160),
      events: {
        order_created: cleanEv(wIn.events && wIn.events.order_created, def.woocommerce.events.order_created),
        order_completed: cleanEv(wIn.events && wIn.events.order_completed, def.woocommerce.events.order_completed)
      }
    },
    custom: {
      enabled: cIn.enabled !== undefined ? Boolean(cIn.enabled) : true,
      events: {
        lead_or_order: cleanEv(cIn.events && cIn.events.lead_or_order, def.custom.events.lead_or_order)
      }
    }
  };
}

export function parseStoreWebhookPayload(platform, topicHeader, rawBody) {
  let d = {};
  try { d = JSON.parse(rawBody || "{}"); } catch (e) { d = {}; }
  const topic = String(topicHeader || d.event || d.topic || "").toLowerCase().trim();
  const fmtItems = (arr) => Array.isArray(arr) ? arr.slice(0, 4).map(x => {
    const qty = Number(x && x.quantity) > 1 ? (Number(x.quantity) + "x ") : "";
    return qty + String((x && (x.name || x.title || x.product_name)) || "Item");
  }).filter(Boolean).join(", ") : "";
  const curFmt = (cur, amt) => {
    if (amt === undefined || amt === null || amt === "") return "";
    const sym = String(cur || "INR").toUpperCase() === "INR" ? "Rs " : (String(cur).toUpperCase() + " ");
    return sym + String(amt);
  };

  if (platform === "shopify") {
    const c = d.customer || {};
    const sa = d.shipping_address || {};
    const ba = d.billing_address || {};
    const ful = (Array.isArray(d.fulfillments) && d.fulfillments[0]) || {};
    const phone = c.phone || sa.phone || ba.phone || d.phone || "";
    const name = [c.first_name, c.last_name].filter(Boolean).join(" ") || sa.name || ba.name || d.email || "Customer";
    const items = fmtItems(d.line_items) || String(d.items || "Order");
    const total = curFmt(d.currency, d.total_price || d.subtotal_price || "");
    let eventKey = "order_create";
    if (topic.includes("fulfill") || ful.tracking_number) eventKey = "order_fulfilled";
    else if (topic.includes("checkout")) eventKey = "checkout_abandoned";
    return {
      eventKey,
      eventName: topic || eventKey,
      phone,
      name,
      orderId: String(d.order_number || d.name || d.id || ""),
      items,
      total,
      status: String(d.fulfillment_status || d.financial_status || eventKey),
      carrier: String(ful.tracking_company || d.carrier || ""),
      trackingNumber: String(ful.tracking_number || (Array.isArray(ful.tracking_numbers) && ful.tracking_numbers[0]) || ""),
      trackingUrl: String(ful.tracking_url || (Array.isArray(ful.tracking_urls) && ful.tracking_urls[0]) || d.order_status_url || ""),
      storeUrl: String(d.abandoned_checkout_url || d.order_status_url || "")
    };
  }

  if (platform === "woocommerce") {
    const ba = d.billing || {};
    const sa = d.shipping || {};
    const meta = Array.isArray(d.meta_data) ? d.meta_data : [];
    const trkMeta = meta.find(m => /track/i.test(String(m && m.key)));
    const st = String(d.status || "").toLowerCase();
    let eventKey = "order_created";
    if (topic.includes("updated") || ["completed", "shipped", "dispatched"].includes(st)) eventKey = "order_completed";
    return {
      eventKey,
      eventName: topic || ("order." + (st || "created")),
      phone: ba.phone || sa.phone || d.phone || "",
      name: [ba.first_name || sa.first_name, ba.last_name || sa.last_name].filter(Boolean).join(" ") || "Customer",
      orderId: String(d.number || d.id || ""),
      items: fmtItems(d.line_items) || "Order",
      total: curFmt(d.currency, d.total || ""),
      status: String(d.status || "processing"),
      carrier: "",
      trackingNumber: String((trkMeta && trkMeta.value) || d.tracking_number || ""),
      trackingUrl: String(d.tracking_url || ""),
      storeUrl: String(d.payment_url || "")
    };
  }

  return {
    eventKey: "lead_or_order",
    eventName: topic || "custom_webhook",
    phone: d.phone || d.mobile || d.whatsapp || d.customer_phone || "",
    name: d.name || d.customer_name || d.full_name || "Customer",
    orderId: String(d.order_id || d.order_number || d.id || ""),
    items: String(d.items || d.product || d.package || d.message || "Website inquiry"),
    total: String(d.total || d.amount || ""),
    status: String(d.status || "received"),
    carrier: String(d.carrier || ""),
    trackingNumber: String(d.tracking_number || ""),
    trackingUrl: String(d.tracking_url || ""),
    storeUrl: String(d.url || d.store_url || "")
  };
}

async function handleStoreWebhookRequest(env, ctx, tenant, platform, base, request) {
  if (!["shopify", "woocommerce", "custom"].includes(platform)) return jres({ error: "Unknown store platform" }, 404);
  const raw = await request.text();
  // Handle WooCommerce webhook ping check cleanly
  if (platform === "woocommerce" && /^webhook_id=/i.test(raw.trim())) {
    return jres({ ok: true, ping: true });
  }
  const cfg = normalizeStoreCfg(tenant.store_cfg_json, false);
  const urlObj = new URL(request.url);
  const keyParam = String(urlObj.searchParams.get("key") || request.headers.get("x-dhanva-key") || "").trim();
  let authOk = Boolean(cfg.secret_key && keyParam && safeEqual(cfg.secret_key, keyParam));
  if (platform === "shopify" && cfg.shopify.webhook_secret) {
    const hdrHmac = String(request.headers.get("x-shopify-hmac-sha256") || "").trim();
    if (hdrHmac) {
      const calc = await hmacSha256Base64(cfg.shopify.webhook_secret, raw);
      if (safeEqual(calc, hdrHmac)) authOk = true;
      else if (!keyParam) return jres({ error: "Invalid Shopify HMAC signature" }, 401);
    }
  } else if (platform === "woocommerce" && cfg.woocommerce.webhook_secret) {
    const wcSig = String(request.headers.get("x-wc-webhook-signature") || "").trim();
    if (wcSig) {
      const calc = await hmacSha256Base64(cfg.woocommerce.webhook_secret, raw);
      if (safeEqual(calc, wcSig)) authOk = true;
      else if (!keyParam) return jres({ error: "Invalid WooCommerce signature" }, 401);
    }
  }
  if (!authOk) return jres({ error: "Invalid webhook key or signature" }, 401);

  const pCfg = cfg[platform];
  if (!pCfg || pCfg.enabled === false) {
    return jres({ ok: true, skipped: true, reason: "Platform integration disabled" });
  }
  const topicHdr = request.headers.get("x-shopify-topic") || request.headers.get("x-wc-webhook-topic") || "";
  const parsed = parseStoreWebhookPayload(platform, topicHdr, raw);
  const rule = (pCfg.events && pCfg.events[parsed.eventKey]) || (pCfg.events && Object.values(pCfg.events)[0]) || { action: "off" };
  const apCfg = await getAutoPayCfg(env);
  const tEnv = buildTenantEnv(env, tenant, base, apCfg);
  const summaryNote = `[${platform.toUpperCase()} • ${parsed.eventName}] ` +
    (parsed.orderId ? `#${parsed.orderId} ` : "") +
    (parsed.items ? `${parsed.items} ` : "") +
    (parsed.total ? `• ${parsed.total}` : "");

  const res = await engineTriggerStoreAction(tEnv, {
    phone: parsed.phone,
    name: parsed.name,
    platform,
    eventName: parsed.eventName,
    orderId: parsed.orderId,
    items: parsed.items,
    total: parsed.total,
    status: parsed.status,
    carrier: parsed.carrier,
    trackingNumber: parsed.trackingNumber,
    trackingUrl: parsed.trackingUrl,
    storeUrl: parsed.storeUrl,
    summaryNote,
    action: rule.action,
    messageText: rule.text,
    templateName: rule.template_name,
    flowId: rule.flow_id
  });
  try {
    await env.MASTER_DB.prepare(
      "INSERT INTO store_webhook_events(tenant_id,platform,event_name,customer_phone,customer_name,order_ref,amount,status,detail,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)"
    ).bind(tenant.id, platform, parsed.eventName.slice(0, 80), String(parsed.phone || "").slice(0, 30), String(parsed.name || "").slice(0, 80), String(parsed.orderId || "").slice(0, 40), String(parsed.total || "").slice(0, 40), String(res.status || "ok").slice(0, 40), String(res.detail || "").slice(0, 240), now()).run();
  } catch (e) {}
  return jres(Object.assign({ ok: true, platform, event: parsed.eventName }, res));
}

async function ensureTenantCourierKey(env, tenant) {
  let ck = String((tenant && tenant.courier_webhook_key) || "").trim();
  if (!ck) {
    ck = crypto.randomUUID().replace(/-/g, "").slice(0, 24);
    await env.MASTER_DB.prepare("UPDATE tenants SET courier_webhook_key=?,updated_at=? WHERE id=?")
      .bind(ck, now(), tenant.id).run();
    if (tenant) tenant.courier_webhook_key = ck;
  }
  return ck;
}

async function handleCourierWebhookRequest(env, ctx, tenant, partnerId, base, request) {
  const url = new URL(request.url);
  const expectedKey = await ensureTenantCourierKey(env, tenant);
  const keyParam = String(
    url.searchParams.get("key") ||
    request.headers.get("x-api-key") ||
    request.headers.get("x-webhook-secret") ||
    ""
  ).trim();
  if (keyParam && !safeEqual(keyParam, expectedKey)) {
    return jres({ error: "Invalid courier webhook key" }, 401);
  }
  const conn = await env.MASTER_DB.prepare("SELECT * FROM courier_connections WHERE tenant_id=? AND partner_id=?")
    .bind(tenant.id, partnerId).first();
  if (!keyParam && (!conn || Number(conn.enabled) !== 1)) {
    return jres({ error: "Missing ?key= webhook secret or partner not enabled" }, 401);
  }

  const raw = await request.text();
  const parsed = parseCourierWebhookPayload(partnerId, raw);
  let creds = {};
  try {
    const rawCreds = await decryptSecret((conn && conn.creds_json) || "{}", env);
    creds = JSON.parse(rawCreds || "{}");
  } catch (e) {}
  let autoNotify = defaultAutoNotifyCfg();
  try { autoNotify = Object.assign(autoNotify, JSON.parse((conn && conn.auto_notify_json) || "{}")); } catch (e) {}

  const trackUrl = buildCarrierTrackUrl(partnerId, parsed.awb, creds.custom_track_url || "");
  const apCfg = await getAutoPayCfg(env);
  const tEnv = buildTenantEnv(env, tenant, base, apCfg);
  await engineEnsureSchema(tEnv);

  let phone = String(parsed.phone || "").replace(/\D+/g, "");
  let cname = String(parsed.name || "").trim();
  if (parsed.awb) {
    try {
      const mc = await tEnv.DB.prepare("SELECT id,wa_id,name,mobile FROM customers WHERE tracking_no LIKE ? LIMIT 1")
        .bind("%" + parsed.awb + "%").first();
      if (mc) {
        if (!phone) phone = String(mc.mobile || mc.wa_id || "").replace(/\D+/g, "");
        if (!cname) cname = String(mc.name || "");
        await tEnv.DB.prepare("UPDATE customers SET ip_status=?,ip_office=?,ip_checked_at=?,updated_at=? WHERE id=?")
          .bind(courierStageLabel(parsed.normStatus), parsed.location || parsed.subCarrier, now(), now(), mc.id).run();
        await tEnv.DB.prepare("INSERT INTO indiapost_events (article_no,customer_id,pvc_id,event_type,status,office,event_time,source,raw_json,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)")
          .bind(parsed.awb, mc.id, "", parsed.normStatus, parsed.rawStatus, parsed.location || parsed.subCarrier, String(now()), partnerId, raw.slice(0, 1500), now()).run();
      }
    } catch (e) {}
  }

  let notifyStatus = "logged_only";
  let detail = "Recorded " + courierStageLabel(parsed.normStatus);
  if (autoNotify[parsed.normStatus] && phone.length >= 10) {
    const alertTxt = buildCourierAlertText(parsed.normStatus, {
      name: cname || "Customer",
      carrier: parsed.subCarrier,
      awb: parsed.awb || parsed.orderRef,
      location: parsed.location,
      rawStatus: parsed.rawStatus,
      trackingUrl: trackUrl,
      business: tenant.business_name || "Our Store"
    });
    const res = await engineTriggerStoreAction(tEnv, {
      phone,
      name: cname || "Customer",
      platform: partnerId,
      eventName: parsed.normStatus,
      orderId: parsed.orderRef || parsed.awb,
      status: parsed.rawStatus,
      carrier: parsed.subCarrier,
      trackingNumber: parsed.awb,
      trackingUrl: trackUrl,
      summaryNote: `[${parsed.subCarrier} • ${courierStageLabel(parsed.normStatus)}] AWB ${parsed.awb || "-"} ${parsed.location ? "@ " + parsed.location : ""}`,
      action: "text",
      messageText: alertTxt
    });
    notifyStatus = res.status || (res.ok ? "sent" : "failed");
    detail = res.detail || detail;
  }

  try {
    await env.MASTER_DB.prepare(
      "INSERT INTO courier_events(tenant_id,partner_id,sub_carrier,awb,order_ref,customer_phone,customer_name,norm_status,raw_status,location,tracking_url,notify_status,detail,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
    ).bind(
      tenant.id, partnerId, parsed.subCarrier.slice(0, 60), parsed.awb.slice(0, 60), parsed.orderRef.slice(0, 50),
      phone.slice(0, 30), cname.slice(0, 80), parsed.normStatus, parsed.rawStatus.slice(0, 80),
      parsed.location.slice(0, 120), trackUrl.slice(0, 320), String(notifyStatus).slice(0, 40), String(detail).slice(0, 240), now()
    ).run();
  } catch (e) {}

  return jres({ ok: true, partner: partnerId, awb: parsed.awb, stage: parsed.normStatus, notify_status: notifyStatus, tracking_url: trackUrl });
}

async function rzpFetch(cfg, path, method = "GET", payload = null) {
  const auth = btoa(cfg.razorpay_key_id + ":" + cfg.razorpay_key_secret);
  const r = await fetch("https://api.razorpay.com/v1" + path, {
    method,
    headers: { authorization: "Basic " + auth, "content-type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((d.error && d.error.description) || "Razorpay API error");
  return d;
}

async function getAutoPayCfg(env) {
  const row = (await env.MASTER_DB.prepare("SELECT * FROM saas_autopay_cfg WHERE id=1").first()) || { gstin: "33BQHPL4753K1ZL", plans_json: "{}", require_autopay_trial: 1 };
  return Object.assign({}, row, {
    razorpay_key_secret: row.razorpay_key_secret ? await decryptSecret(row.razorpay_key_secret, env) : "",
    razorpay_webhook_secret: row.razorpay_webhook_secret ? await decryptSecret(row.razorpay_webhook_secret, env) : "",
    fcm_service_account: row.fcm_service_account ? await decryptSecret(row.fcm_service_account, env) : "",
    meta_app_secret: row.meta_app_secret ? await decryptSecret(row.meta_app_secret, env) : ""
  });
}

const RATE_BUCKETS = new Map();
function checkRateLimit(bucket, req, maxPerMin = 30) {
  const ip = String(req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "anon").split(",")[0].trim() || "anon";
  const nowMs = Date.now();
  const k = bucket + ":" + ip;
  let rec = RATE_BUCKETS.get(k);
  if (!rec || nowMs > rec.resetAt) {
    if (RATE_BUCKETS.size > 2000) RATE_BUCKETS.clear();
    rec = { count: 1, resetAt: nowMs + 60000 };
    RATE_BUCKETS.set(k, rec);
    return true;
  }
  rec.count++;
  return rec.count <= maxPerMin;
}
function rateLimitRes() {
  return jres({ error: "Too many requests. Please try again after 1 minute." }, 429, { "retry-after": "60" });
}

function makeForwardedReq(request, innerUrlStr) {
  const init = {
    method: request.method,
    headers: request.headers
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }
  const req = new Request(innerUrlStr, init);
  INTERNAL_REQS.add(req);
  return req;
}

export class InboxHub {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (String(request.headers.get("upgrade") || "").toLowerCase() === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      try { server.send(JSON.stringify({ type: "connected", ts: now() })); } catch (e) {}
      return new Response(null, { status: 101, webSocket: client });
    }
    if (url.pathname === "/broadcast" && request.method === "POST") {
      const payload = await request.text();
      const sockets = this.ctx.getWebSockets();
      let sent = 0;
      for (const ws of sockets) {
        try {
          ws.send(payload);
          sent++;
        } catch (e) {
          try { ws.close(1011, "send error"); } catch (e2) {}
        }
      }
      return new Response(JSON.stringify({ ok: true, sockets: sent }), { headers: { "content-type": "application/json" } });
    }
    return new Response("Not found", { status: 404 });
  }
  webSocketMessage(ws, message) {
    try {
      if (String(message) === "ping") ws.send("pong");
    } catch (e) {}
  }
  webSocketClose(ws) {
    try { ws.close(); } catch (e) {}
  }
  webSocketError(ws) {
    try { ws.close(); } catch (e) {}
  }
}

export default {
  async fetch(request, env, ctx) {
    try {
      await ensureMaster(env);
      const url = new URL(request.url);
      const reqHost = normHost(url.hostname);
      if (reqHost && !["priyavisuals.shop", "workers.dev"].includes(reqHost) && !reqHost.endsWith(".workers.dev")) {
        const cdTenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE custom_domain=? LIMIT 1").bind(reqHost).first();
        if (cdTenant) {
          if (!isTenantActive(cdTenant)) return new Response("This business website is currently paused.", { status: 403 });
          if (url.pathname === "/lead" && request.method === "POST") {
            if (!checkRateLimit("lead", request, 15)) return rateLimitRes();
            return await handlePublicSiteLead(env, ctx, cdTenant, "/bot", request);
          }
          if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/s/" + cdTenant.slug)) {
            return hres(renderClientSiteHtml("", cdTenant, "/lead"), 200);
          }
          return new Response("Not found", { status: 404 });
        }
      }
      const { base, inner } = getBaseAndInnerPath(url.pathname);
      const innerUrl = new URL(url.toString());
      innerUrl.pathname = inner;

      // 1. Public Razorpay AutoPay Webhook (no user session cookie)
      if (inner === "/api/razorpay/webhook" && request.method === "POST") {
        const raw = await request.text();
        const cfg = await getAutoPayCfg(env);
        if (!cfg.razorpay_webhook_secret) return jres({ error: "Webhook secret not set" }, 400);
        const sig = request.headers.get("x-razorpay-signature") || "";
        const expected = await hmacSha256Hex(cfg.razorpay_webhook_secret, raw);
        if (!safeEqual(sig, expected)) return jres({ error: "Invalid signature" }, 401);
        const evt = JSON.parse(raw || "{}");
        const evName = String(evt.event || "");
        const sub = evt.payload && evt.payload.subscription && evt.payload.subscription.entity;
        const pay = evt.payload && evt.payload.payment && evt.payload.payment.entity;
        const tid = Number((sub && sub.notes && sub.notes.tenant_id) || (pay && pay.notes && pay.notes.tenant_id) || 0);
        const subId = (sub && sub.id) || (pay && pay.subscription_id) || "";
        const t = tid > 0
          ? await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE id=?").bind(tid).first()
          : (subId ? await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE razorpay_sub_id=?").bind(subId).first() : null);
        if (t) {
          const foundTid = Number(t.id);
          if (evName === "subscription.charged" || evName === "subscription.activated") {
            const curExp = Math.max(now(), Number(t.expires_at || 0));
            const addDays = String(t.billing_cycle || "monthly") === "yearly" ? 366 : 32;
            const nextExp = curExp + addDays * 86400;
            await env.MASTER_DB.prepare("UPDATE tenants SET status='active',expires_at=?,razorpay_sub_id=?,razorpay_sub_status=?,updated_at=? WHERE id=?")
              .bind(nextExp, subId || t.razorpay_sub_id || "", evName, now(), foundTid).run();
            if (pay && pay.id) {
              await env.MASTER_DB.prepare("INSERT OR IGNORE INTO saas_payments(tenant_id,razorpay_payment_id,razorpay_sub_id,amount,currency,status,raw_json,created_at) VALUES(?,?,?,?,?,?,?,?)")
                .bind(foundTid, pay.id, subId || "", Math.round(Number(pay.amount || 0) / 100), pay.currency || "INR", pay.status || "captured", raw.slice(0, 4000), now()).run();
            }
          } else if (evName === "subscription.halted" || evName === "subscription.cancelled") {
            await env.MASTER_DB.prepare("UPDATE tenants SET razorpay_sub_status=?,updated_at=? WHERE id=?")
              .bind(evName, now(), foundTid).run();
          }
        }
        return jres({ ok: true });
      }

      // 1C. Central Meta Tech Provider Webhook: /bot/wh or /bot/webhook (single app URL for all clients + Coexistence)
      async function hmacSha256Hex(secret, raw) {
        const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
        const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(raw));
        return "sha256=" + [...new Uint8Array(sig)].map(x => x.toString(16).padStart(2, "0")).join("");
      }
      if (inner === "/wh" || inner === "/webhook") {
        const apCfg = await getAutoPayCfg(env);
        const masterSecret = String((apCfg && apCfg.meta_app_secret) || env.META_APP_SECRET || "").trim();
        const masterVerify = String((apCfg && apCfg.meta_verify_token) || env.META_VERIFY_TOKEN || "dhanvaflow_meta_verify").trim();
        if (request.method === "GET") {
          const q = innerUrl.searchParams;
          if (q.get("hub.verify_token") !== masterVerify) return new Response("Forbidden", { status: 403 });
          return new Response(q.get("hub.challenge") || "", { status: 200 });
        }
        if (request.method === "POST") {
          const raw = await request.text();
          const hdrSig = String(request.headers.get("x-hub-signature-256") || "");
          if (!hdrSig || !masterSecret) return new Response("Invalid signature", { status: 401 });
          const expected = await hmacSha256Hex(masterSecret, raw);
          const sigOk = expected.length === hdrSig.length && [...expected].every((c, i) => c === hdrSig[i]);
          if (!sigOk) return new Response("Invalid signature", { status: 401 });
          let payload;
          try { payload = JSON.parse(raw); } catch { return new Response("Bad request", { status: 400 }); }
          const entries = Array.isArray(payload && payload.entry) ? payload.entry : [];
          if (!entries.length) return new Response("OK", { status: 200 });

          const resolveRoute = async (pid, wid) => {
            if (pid) {
              const r1 = await env.MASTER_DB.prepare("SELECT t.* FROM meta_phone_routes m JOIN tenants t ON t.id=m.tenant_id WHERE m.phone_number_id=? LIMIT 1").bind(pid).first();
              if (r1) return r1;
            }
            if (wid) {
              const r2 = await env.MASTER_DB.prepare("SELECT t.* FROM meta_phone_routes m JOIN tenants t ON t.id=m.tenant_id WHERE m.waba_id=? LIMIT 1").bind(wid).first();
              if (r2) return r2;
            }
            // Fallback discovery scan across active tenants if route cache missed
            const allTenants = (await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE status IN ('active','trial')").all()).results || [];
            for (const cand of allTenants) {
              try {
                const cEnv = buildTenantEnv(env, cand, base, apCfg);
                await engineEnsureSchema(cEnv);
                const nums = (await cEnv.DB.prepare("SELECT phone_number_id,waba_id,COALESCE(is_coexistence,0) AS is_coexistence FROM whatsapp_numbers WHERE active=1").all()).results || [];
                for (const num of nums) {
                  await env.MASTER_DB.prepare(
                    "INSERT INTO meta_phone_routes(phone_number_id,waba_id,tenant_id,is_coexistence,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(phone_number_id) DO UPDATE SET waba_id=excluded.waba_id,tenant_id=excluded.tenant_id,is_coexistence=excluded.is_coexistence,updated_at=excluded.updated_at"
                  ).bind(String(num.phone_number_id), String(num.waba_id || ""), cand.id, Number(num.is_coexistence || 0), now()).run();
                }
                if (nums.some(n => (pid && n.phone_number_id === pid) || (wid && n.waba_id === wid))) return cand;
              } catch (e) {}
            }
            return null;
          };

          const byTenant = new Map();
          for (const entry of entries) {
            const wid = String((entry && entry.id) || "").trim();
            let pid = "";
            for (const ch of (entry && entry.changes) || []) {
              const p = ch && ch.value && ch.value.metadata && ch.value.metadata.phone_number_id;
              if (p) { pid = String(p).trim(); break; }
            }
            const tRow = await resolveRoute(pid, wid);
            if (!tRow) continue;
            if (!byTenant.has(tRow.id)) byTenant.set(tRow.id, { tenant: tRow, entries: [] });
            byTenant.get(tRow.id).entries.push(entry);
          }

          if (!byTenant.size) return new Response("OK", { status: 200 });
          const singleTenant = byTenant.size === 1;
          for (const group of byTenant.values()) {
            const t = group.tenant;
            if (!isTenantActive(t)) continue;
            const tEnv = buildTenantEnv(env, t, base, apCfg);
            tEnv.META_APP_SECRET = masterSecret;
            const tr = await getTrialUsage(env, t);
            if (tr.locked) tEnv.__TRIAL_REPLY_LOCKED = true;
            const subRaw = singleTenant ? raw : JSON.stringify({ object: payload.object || "whatsapp_business_account", entry: group.entries });
            const subSig = singleTenant ? hdrSig : await hmacSha256Hex(masterSecret, subRaw);
            innerUrl.pathname = "/webhook";
            const fwdHeaders = new Headers(request.headers);
            fwdHeaders.set("x-hub-signature-256", subSig);
            fwdHeaders.set("content-type", "application/json");
            const fwd = new Request(innerUrl.toString(), { method: "POST", headers: fwdHeaders, body: subRaw });
            await engineHandleRequest(fwd, tEnv, ctx);
          }
          return new Response("OK", { status: 200 });
        }
        return new Response("Method not allowed", { status: 405 });
      }

      // 2. Client Meta WhatsApp Webhook: /bot/wh/<slug> or /bot/webhook/<slug>
      if (inner.startsWith("/wh/") || inner.startsWith("/webhook/")) {
        const rest = inner.startsWith("/webhook/") ? inner.slice("/webhook/".length) : inner.slice(4);
        const slug = rest.split("/")[0].toLowerCase().replace(/[^a-z0-9_-]/g, "");
        if (!slug) return new Response("Missing slug", { status: 400 });
        const tenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
        if (!tenant) return new Response("Unknown tenant", { status: 404 });
        if (!isTenantActive(tenant)) {
          if (request.method === "GET") return new Response("Tenant suspended", { status: 403 });
          return new Response("OK", { status: 200 });
        }
        const apCfg = await getAutoPayCfg(env);
        const tEnv = buildTenantEnv(env, tenant, base, apCfg);
        if (request.method === "POST") {
          const tr = await getTrialUsage(env, tenant);
          if (tr.locked) tEnv.__TRIAL_REPLY_LOCKED = true;
        }
        innerUrl.pathname = "/webhook";
        const fwd = new Request(innerUrl.toString(), request);
        return await engineHandleRequest(fwd, tEnv, ctx);
      }

      // 2B. External Store & Website Webhooks: /bot/wh-store/<slug>/<platform>
      if (inner.startsWith("/wh-store/")) {
        const parts = inner.slice("/wh-store/".length).split("/").filter(Boolean);
        const slug = String(parts[0] || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
        const platform = String(parts[1] || "custom").toLowerCase().replace(/[^a-z0-9_-]/g, "");
        if (!slug) return jres({ error: "Missing tenant slug" }, 400);
        const storeTenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
        if (!storeTenant) return jres({ error: "Unknown store tenant" }, 404);
        if (!isTenantActive(storeTenant)) return jres({ error: "Tenant subscription inactive" }, 403);
        if (request.method === "GET") return jres({ ok: true, slug, platform, ready: true });
        if (request.method === "POST") return await handleStoreWebhookRequest(env, ctx, storeTenant, platform, base, request);
        return jres({ error: "Method not allowed" }, 405);
      }

      // 2C. Multi-Courier Tracking Webhooks: /bot/wh-courier/<slug>/<partner>
      if (inner.startsWith("/wh-courier/")) {
        const parts = inner.slice("/wh-courier/".length).split("/").filter(Boolean);
        const slug = String(parts[0] || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
        const partner = String(parts[1] || "custom").toLowerCase().replace(/[^a-z0-9_-]/g, "");
        if (!slug) return jres({ error: "Missing tenant slug" }, 400);
        const cTenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
        if (!cTenant) return jres({ error: "Unknown courier tenant" }, 404);
        if (!isTenantActive(cTenant)) return jres({ error: "Tenant subscription inactive" }, 403);
        if (request.method === "GET") return jres({ ok: true, slug, partner, ready: true });
        if (request.method === "POST") return await handleCourierWebhookRequest(env, ctx, cTenant, partner, base, request);
        return jres({ error: "Method not allowed" }, 405);
      }

      // 3. Public Media for WhatsApp Cloud API: /bot/media/pub/<slug>/<r2key>
      if (inner.startsWith("/media/pub/")) {
        const rest = inner.slice("/media/pub/".length);
        const slash = rest.indexOf("/");
        if (slash > 0) {
          const slug = rest.slice(0, slash).toLowerCase().replace(/[^a-z0-9_-]/g, "");
          const key = rest.slice(slash + 1);
          const tenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
          if (tenant) {
            const tEnv = buildTenantEnv(env, tenant, base);
            innerUrl.pathname = "/media/pub/" + key;
            const fwd = new Request(innerUrl.toString(), request);
            return await engineHandleRequest(fwd, tEnv, ctx);
          }
        }
      }

      // 3A. Public PWA & Split JS Assets (served before auth/DB for instant cached loads)
      if (inner === "/app.js") return jsBundleRes(getSplitBundle("app:" + (base || ""), APP, (base || "") + "/app.js").js);
      if (inner === "/design.js") return jsBundleRes(getSplitBundle("design:" + (base || ""), DESIGN_HTML, (base || "") + "/design.js").js);
      if (inner === "/manifest.webmanifest" || inner === "/sw.js" || inner === "/icon-192.png" || inner === "/icon-512.png") {
        const res = pushStatic(inner);
        if (res) return res;
      }

      // 3A2. Public Industry-Adapted Client Mini-Website (/bot/s/<slug> & /bot/s/<slug>/lead)
      if (inner.startsWith("/s/")) {
        const parts = inner.slice(3).split("/").filter(Boolean);
        const slug = String(parts[0] || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
        const action = parts[1] || "";
        if (!slug) return new Response("Not found", { status: 404 });
        const siteTenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
        if (!siteTenant) return new Response("Website not found", { status: 404 });
        if (!isTenantActive(siteTenant)) return new Response("This business website is currently paused.", { status: 403 });
        if (action === "lead" && request.method === "POST") {
          if (!checkRateLimit("lead", request, 15)) return rateLimitRes();
          return await handlePublicSiteLead(env, ctx, siteTenant, base, request);
        }
        if (request.method === "GET" && !action) {
          return hres(renderClientSiteHtml(base, siteTenant), 200);
        }
        return new Response("Not found", { status: 404 });
      }

      // 3B. Public Trial Booking (Strictly Gated by Plan + Razorpay AutoPay)
      if (inner === "/api/public/trial" && request.method === "POST") {
        return jres({ error: "Plan selection & AutoPay authorization is required before activating a Free Trial." }, 400);
      }
      if (inner === "/api/public/trial/start" && request.method === "POST") {
        if (!checkRateLimit("trial", request, 10)) return rateLimitRes();
        const b = await request.json().catch(() => ({}));
        const biz = String(b.business_name || "").trim().slice(0, 120);
        const owner = String(b.owner_name || "").trim().slice(0, 100);
        const phone = String(b.phone || "").trim().slice(0, 40);
        const email = String(b.email || "").toLowerCase().trim().slice(0, 120);
        const ind = String(b.industry || "").trim().slice(0, 50);
        const rawPlan = String(b.plan_name || "Business").trim();
        const plan = rawPlan === "Starter" ? "Starter" : (rawPlan === "Autopilot" ? "Autopilot" : "Business");
        const cycle = String(b.billing_cycle || "monthly").toLowerCase() === "yearly" ? "yearly" : "monthly";
        const baseMo = plan === "Starter" ? 999 : (plan === "Autopilot" ? 3499 : 1999);
        const fee = cycle === "yearly" ? Math.round(baseMo * 12 * 0.9) : baseMo;
        const notes = String(b.notes || "").trim().slice(0, 400);
        const pass = String(b.password || "");
        if (!biz || !phone || !email) return jres({ error: "Business name, WhatsApp number and Email are required" }, 400);
        if (!ind) return jres({ error: "Please select your business industry" }, 400);
        if (pass.length < 6) return jres({ error: "Please create a login password (minimum 6 characters)" }, 400);
        const apCfg = await getAutoPayCfg(env);
        const reqAutoPay = (apCfg.require_autopay_trial === undefined || apCfg.require_autopay_trial === null) ? true : Number(apCfg.require_autopay_trial) === 1;
        const pHash = await passwordHash(pass);
        if (!reqAutoPay) {
          const ins = await env.MASTER_DB.prepare(
            "INSERT INTO saas_trial_requests(business_name,owner_name,phone,email,industry,plan_name,billing_cycle,monthly_fee,notes,password_hash,autopay_verified,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,0,'pending',?)"
          ).bind(biz, owner, phone, email, ind, plan, cycle, fee, notes, pHash, now()).run();
          const trialId = Number(ins && ins.meta && ins.meta.last_row_id);
          return jres({ ok: true, trial_id: trialId, skip_autopay: true, plan_name: plan, billing_cycle: cycle, monthly_fee: fee });
        }
        if (!apCfg.razorpay_key_id || !apCfg.razorpay_key_secret) {
          return jres({ error: "AutoPay payment gateway is not configured by Admin yet. Trial requires active AutoPay setup." }, 400);
        }
        const ins = await env.MASTER_DB.prepare(
          "INSERT INTO saas_trial_requests(business_name,owner_name,phone,email,industry,plan_name,billing_cycle,monthly_fee,notes,password_hash,autopay_verified,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,0,'awaiting_autopay',?)"
        ).bind(biz, owner, phone, email, ind, plan, cycle, fee, notes, pHash, now()).run();
        const trialId = Number(ins && ins.meta && ins.meta.last_row_id);
        let plans = {};
        try { plans = JSON.parse(apCfg.plans_json || "{}"); } catch (e) {}
        const amtPaise = Math.round(fee * 100);
        const planKey = (cycle === "yearly" ? "YR_INR_" : "INR_") + amtPaise;
        let planId = plans[planKey];
        if (!planId) {
          const pl = await rzpFetch(apCfg, "/plans", "POST", {
            period: cycle === "yearly" ? "yearly" : "monthly",
            interval: 1,
            item: { name: "DhanvaFlow - " + plan + (cycle === "yearly" ? " Yearly 10% OFF" : " Monthly") + " (Rs " + fee + ")", amount: amtPaise, currency: "INR" }
          });
          planId = pl.id;
          plans[planKey] = planId;
          await env.MASTER_DB.prepare("UPDATE saas_autopay_cfg SET plans_json=?,updated_at=? WHERE id=1").bind(JSON.stringify(plans), now()).run();
        }
        const sub = await rzpFetch(apCfg, "/subscriptions", "POST", {
          plan_id: planId,
          total_count: cycle === "yearly" ? 10 : 60,
          start_at: now() + 7 * 86400,
          customer_notify: 1,
          notes: { trial_req_id: String(trialId), email, plan_name: plan, billing_cycle: cycle, industry: ind }
        });
        await env.MASTER_DB.prepare("UPDATE saas_trial_requests SET razorpay_sub_id=? WHERE id=?").bind(sub.id, trialId).run();
        return jres({ ok: true, trial_id: trialId, key_id: apCfg.razorpay_key_id, subscription_id: sub.id, short_url: sub.short_url, plan_name: plan, billing_cycle: cycle, monthly_fee: fee });
      }
      if (inner === "/api/public/trial/verify" && request.method === "POST") {
        if (!checkRateLimit("trialv", request, 15)) return rateLimitRes();
        const b = await request.json().catch(() => ({}));
        const trialId = Number(b.trial_id) || 0;
        const pid = String(b.razorpay_payment_id || "");
        const sid = String(b.razorpay_subscription_id || "");
        const sig = String(b.razorpay_signature || "");
        if (!trialId || !pid || !sid || !sig) return jres({ error: "Missing AutoPay verification details" }, 400);
        const apCfg = await getAutoPayCfg(env);
        if (!apCfg.razorpay_key_secret) return jres({ error: "AutoPay not configured" }, 400);
        const expected = await hmacSha256Hex(apCfg.razorpay_key_secret, pid + "|" + sid);
        if (!safeEqual(sig, expected)) return jres({ error: "AutoPay signature verification failed" }, 400);
        const row = await env.MASTER_DB.prepare("SELECT id,razorpay_sub_id FROM saas_trial_requests WHERE id=?").bind(trialId).first();
        if (!row || (row.razorpay_sub_id && row.razorpay_sub_id !== sid)) {
          return jres({ error: "Invalid subscription reference for trial" }, 400);
        }
        await env.MASTER_DB.prepare("UPDATE saas_trial_requests SET autopay_verified=1,razorpay_payment_id=?,razorpay_sub_id=?,status='pending' WHERE id=?")
          .bind(pid, sid, trialId).run();
        return jres({ ok: true });
      }

      // 4. First-time Super Admin Bootstrap
      if (inner === "/api/master/bootstrap" && request.method === "POST") {
        const cnt = await env.MASTER_DB.prepare("SELECT COUNT(*) AS n FROM saas_users WHERE tenant_id=0 AND role='super_admin'").first();
        if (Number(cnt && cnt.n) > 0) return jres({ error: "Master account already exists" }, 409);
        const b = await request.json().catch(() => ({}));
        const email = String(b.email || "").toLowerCase().trim();
        const pass = String(b.password || "");
        const name = String(b.name || "Master Admin").trim();
        if (!email || pass.length < 6) return jres({ error: "Valid email and password (min 6 chars) required" }, 400);
        const hash = await passwordHash(pass);
        const r = await env.MASTER_DB.prepare("INSERT INTO saas_users(tenant_id,email,name,password_hash,role,active,created_at) VALUES(0,?,?,?,'super_admin',1,?)")
          .bind(email, name, hash, now()).run();
        const uid = Number(r && r.meta && r.meta.last_row_id);
        const raw = crypto.randomUUID() + crypto.randomUUID();
        await env.MASTER_DB.prepare("INSERT INTO saas_sessions(id,user_id,tenant_id,expires_at,created_at) VALUES(?,?,0,?,?)")
          .bind(await sha256(raw), uid, now() + 2592000, now()).run();
        return jres({ ok: true }, 200, { "set-cookie": `pv_saas_session=${encodeURIComponent(raw)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000` });
      }

      // 5. Unified Login / Logout
      if (inner === "/api/auth/login" && request.method === "POST") {
        if (!checkRateLimit("login", request, 20)) return rateLimitRes();
        const b = await request.json().catch(() => ({}));
        const email = String(b.email || "").toLowerCase().trim();
        const pass = String(b.password || "");
        const u = await env.MASTER_DB.prepare("SELECT * FROM saas_users WHERE email=? AND active=1").bind(email).first();
        if (!u || !(await passwordVerify(pass, u.password_hash))) return jres({ error: "Invalid email or password" }, 401);
        const dm = await detectDeviceMeta(request, b.device_id);
        const tNow = now();
        if (Number(u.tenant_id) > 0) {
          const tRow = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE id=?").bind(Number(u.tenant_id)).first();
          if (tRow) {
            // Re-login from same browser/device replaces its own session slot cleanly
            if (dm.device_fp) {
              await env.MASTER_DB.prepare("DELETE FROM saas_sessions WHERE user_id=? AND device_fp=?").bind(u.id, dm.device_fp).run();
            }
            const lim = getTenantLimits(tRow);
            const activeCut = tNow - 43200; // Active within last 12 hours
            const sessRows = (await env.MASTER_DB.prepare(
              "SELECT device_type FROM saas_sessions WHERE tenant_id=? AND expires_at>? AND COALESCE(NULLIF(last_seen_at,0),created_at)>?"
            ).bind(Number(u.tenant_id), tNow, activeCut).all()).results || [];
            const webCnt = sessRows.filter(x => x.device_type !== "mobile").length;
            const mobCnt = sessRows.filter(x => x.device_type === "mobile").length;
            const totCnt = sessRows.length;
            if (lim.strict_split) {
              if (dm.device_type === "web" && webCnt >= lim.max_web) {
                return jres({ error: "Starter Plan allows only 1 Computer Browser & 1 Mobile Live Inbox (already open on another Computer Browser). Logout there or upgrade to Business (3 Team Seats)." }, 403);
              }
              if (dm.device_type === "mobile" && mobCnt >= lim.max_mobile) {
                return jres({ error: "Starter Plan allows only 1 Computer Browser & 1 Mobile Live Inbox (already open on another Mobile). Logout there or upgrade to Business (3 Team Seats)." }, 403);
              }
            }
            if (totCnt >= lim.max_total_devices) {
              return jres({ error: "Team Inbox limit reached (" + totCnt + "/" + lim.max_total_devices + " active devices on " + (tRow.plan_name || "Starter") + "). Logout another device or upgrade your plan." }, 403);
            }
          }
        }
        const raw = crypto.randomUUID() + crypto.randomUUID();
        await env.MASTER_DB.prepare("INSERT INTO saas_sessions(id,user_id,tenant_id,device_type,device_fp,last_seen_at,expires_at,created_at) VALUES(?,?,?,?,?,?,?,?)")
          .bind(await sha256(raw), u.id, u.tenant_id, dm.device_type, dm.device_fp, tNow, tNow + 2592000, tNow).run();
        return jres({ user: { id: u.id, email: u.email, name: u.name, role: u.role, tenant_id: u.tenant_id } }, 200, {
          "set-cookie": `pv_saas_session=${encodeURIComponent(raw)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`
        });
      }
      if (inner === "/api/auth/logout") {
        const tok = parseCookies(request).pv_saas_session;
        if (tok) await env.MASTER_DB.prepare("DELETE FROM saas_sessions WHERE id=?").bind(await sha256(tok)).run();
        return jres({ ok: true }, 200, { "set-cookie": "pv_saas_session=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax" });
      }

      // 5B. Public Legal, Compliance & Meta Data Deletion Pages
      if (inner === "/data-deletion" && request.method === "POST") {
        const apCfg = await getAutoPayCfg(env);
        const ct = String(request.headers.get("content-type") || "").toLowerCase();
        let signedReq = "";
        if (ct.includes("application/json")) {
          const b = await request.json().catch(() => ({}));
          signedReq = String((b && b.signed_request) || "");
        } else {
          const rawBody = await request.text().catch(() => "");
          signedReq = String(new URLSearchParams(rawBody).get("signed_request") || "");
        }
        let userId = "guest";
        if (signedReq.includes(".")) {
          const parts = signedReq.split(".");
          const sigB64u = parts[0], payB64u = parts[1];
          const appSecret = String((apCfg && apCfg.meta_app_secret) || env.META_APP_SECRET || "").trim();
          const b64d = s => atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
          try {
            if (appSecret) {
              const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(appSecret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
              const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payB64u));
              const macB64u = btoa(String.fromCharCode(...new Uint8Array(mac))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
              if (macB64u !== sigB64u) return jres({ error: "Invalid signed_request signature" }, 403);
            }
            const parsed = JSON.parse(b64d(payB64u));
            if (parsed && parsed.user_id) userId = String(parsed.user_id);
          } catch (e) {}
        }
        const code = "DFDEL-" + (await sha256("del:" + userId + ":" + now())).slice(0, 12).toUpperCase();
        return jres({ url: innerUrl.origin + (base || "") + "/data-deletion?code=" + encodeURIComponent(code), confirmation_code: code });
      }
      if (request.method === "GET" && ["/privacy", "/privacy-policy", "/terms", "/refund", "/refund-policy", "/contact", "/data-deletion"].includes(inner)) {
        const kind = inner.includes("privacy") ? "privacy" : (inner.includes("terms") ? "terms" : (inner.includes("refund") ? "refund" : (inner.includes("data-deletion") ? "deletion" : "contact")));
        return hres(renderLegalHtml(base, kind), 200);
      }

      // 6. Auth Gate
      const authCtx = await getSaasAuth(request, env);
      if (!authCtx) {
        if (inner.startsWith("/api/") || inner.startsWith("/media/")) return jres({ error: "Please log in" }, 401);
        const cnt = await env.MASTER_DB.prepare("SELECT COUNT(*) AS n FROM saas_users WHERE tenant_id=0 AND role='super_admin'").first();
        const apCfg = await getAutoPayCfg(env);
        const hasRzp = !!(apCfg.razorpay_key_id && apCfg.razorpay_key_secret);
        const reqAutoPay = (apCfg.require_autopay_trial === undefined || apCfg.require_autopay_trial === null) ? true : Number(apCfg.require_autopay_trial) === 1;
        return hres(renderLoginHtml(base, Number(cnt && cnt.n) === 0, publicIndustrySummary(), hasRzp, reqAutoPay));
      }
      const { user, tenant } = authCtx;

      // 7. Master Super Admin Routes
      if (user.role === "super_admin" && Number(user.tenant_id) === 0) {
        if (inner === "/" || inner === "/index.html") return hres(renderMasterHtml(base, user, publicIndustrySummary()));
        if (inner === "/api/master/overview" && request.method === "GET") {
          const tenants = (await env.MASTER_DB.prepare("SELECT id,slug,business_name,owner_name,phone,email,db_binding,r2_prefix,status,plan_name,billing_cycle,monthly_fee,expires_at,enabled_tabs,allowed_packs,industry,website_json,custom_domain,limits_json,trial_cust_limit,meta_verify_token,razorpay_sub_id,razorpay_sub_status,created_at FROM tenants ORDER BY id DESC").all()).results || [];
          const tNow = now(), activeCut = tNow - 43200;
          const allSess = (await env.MASTER_DB.prepare("SELECT tenant_id,device_type FROM saas_sessions WHERE tenant_id>0 AND expires_at>? AND COALESCE(NULLIF(last_seen_at,0),created_at)>?").bind(tNow, activeCut).all()).results || [];
          for (const tRow of tenants) {
            if (tRow.status === "trial") {
              const u = await getTrialUsage(env, tRow);
              tRow.cust_count = u.count;
            }
            tRow.health = await getTenantBroadcastHealth(env, tRow, true);
            tRow.limits = getTenantLimits(tRow);
            tRow.has_app_secret = !!tRow.meta_app_secret;
            tRow.r2_stats = await getTenantR2Stats(env, tRow);
            const ts = allSess.filter(s => Number(s.tenant_id) === Number(tRow.id));
            tRow.active_devices = { web: ts.filter(s => s.device_type !== "mobile").length, mobile: ts.filter(s => s.device_type === "mobile").length, total: ts.length };
          }
          const payments = (await env.MASTER_DB.prepare("SELECT p.*, t.business_name FROM saas_payments p LEFT JOIN tenants t ON t.id=p.tenant_id ORDER BY p.id DESC LIMIT 50").all()).results || [];
          const trials = (await env.MASTER_DB.prepare("SELECT id,business_name,owner_name,phone,email,industry,plan_name,billing_cycle,monthly_fee,notes,autopay_verified,razorpay_sub_id,razorpay_payment_id,status,tenant_id,created_at,(CASE WHEN password_hash IS NOT NULL AND password_hash<>'' THEN 1 ELSE 0 END) AS has_pass FROM saas_trial_requests ORDER BY id DESC LIMIT 100").all()).results || [];
          const ap = await getAutoPayCfg(env);
          const avail = slotBindings(env);
          const used = new Set(tenants.map(x => x.db_binding));
          const slots = avail.map(s => ({ name: s, used: used.has(s) }));
          return jres({
            tenants,
            payments,
            trials,
            slots,
            autopay: {
              razorpay_key_id: ap.razorpay_key_id || "",
              gstin: ap.gstin || "33BQHPL4753K1ZL",
              require_autopay_trial: (ap.require_autopay_trial === undefined || ap.require_autopay_trial === null) ? 1 : Number(ap.require_autopay_trial),
              has_fcm: !!(ap.fcm_service_account || env.FCM_SERVICE_ACCOUNT),
              has_apk: !!ap.apk_r2_key,
              apk_updated_at: Number(ap.apk_updated_at || 0)
            },
            meta: {
              app_id: ap.meta_app_id || "",
              has_secret: !!ap.meta_app_secret,
              config_id: ap.meta_config_id || "",
              verify_token: ap.meta_verify_token || "dhanvaflow_meta_verify"
            }
          });
        }
        if (inner === "/api/master/tenants" && request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          const id = Number(b.id) || 0;
          const biz = String(b.business_name || "").trim();
          const email = String(b.email || "").toLowerCase().trim();
          if (!biz || !email) return jres({ error: "Business Name and Login Email are required" }, 400);
          const tabsStr = JSON.stringify(b.enabled_tabs && typeof b.enabled_tabs === "object" ? b.enabled_tabs : {});
          const allowedArr = Array.isArray(b.allowed_packs) ? [...new Set(b.allowed_packs.map(x => String(x || "").trim()).filter(Boolean))] : [];
          if (!id && b.pack_id && !allowedArr.includes(String(b.pack_id))) allowedArr.push(String(b.pack_id));
          const allowedStr = JSON.stringify(allowedArr);
          const industryVal = String(b.industry || b.pack_id || allowedArr[0] || "").trim().toLowerCase();
          const customDom = normHost(b.custom_domain || "");
          if (customDom) {
            const clash = await env.MASTER_DB.prepare("SELECT id FROM tenants WHERE custom_domain=? AND id<>?").bind(customDom, id).first();
            if (clash) return jres({ error: "Custom domain '" + customDom + "' is already assigned to another client." }, 400);
          }
          let limObj = {};
          if (b.limits && typeof b.limits === "object") {
            if (Number(b.limits.extra_seats) > 0) limObj.extra_seats = Math.min(50, Math.floor(Number(b.limits.extra_seats)));
            if (Number(b.limits.max_numbers) > 0) limObj.max_numbers = Math.floor(Number(b.limits.max_numbers));
            if (Number(b.limits.max_flows) > 0) limObj.max_flows = Math.floor(Number(b.limits.max_flows));
          }
          const limitsStr = JSON.stringify(limObj);
          const fee = Math.max(0, Number(b.monthly_fee) || 0);
          const exp = Number(b.expires_at) || 0;
          const st = ["active", "trial", "suspended"].includes(b.status) ? b.status : "active";
          const plan = String(b.plan_name || "Business CRM").trim();
          const bCycle = String(b.billing_cycle || "monthly").toLowerCase() === "yearly" ? "yearly" : "monthly";
          const trialLimit = Math.max(1, Math.min(100000, Number(b.trial_cust_limit) || TRIAL_CUST_LIMIT_DEFAULT));
          const t = now();
          if (id) {
            const cur = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE id=?").bind(id).first();
            if (!cur) return jres({ error: "Client not found" }, 404);
            const vt = String(b.meta_verify_token || cur.meta_verify_token || ("pvbot_" + cur.slug)).trim();
            const rawSec = String(b.meta_app_secret || "").trim();
            const sec = rawSec ? await encryptSecret(rawSec, env) : (cur.meta_app_secret ? await encryptSecret(await decryptSecret(cur.meta_app_secret, env), env) : "");
            const nextInd = industryVal || cur.industry || "";
            await env.MASTER_DB.prepare("UPDATE tenants SET business_name=?,owner_name=?,phone=?,email=?,status=?,plan_name=?,billing_cycle=?,monthly_fee=?,expires_at=?,enabled_tabs=?,allowed_packs=?,industry=?,custom_domain=?,limits_json=?,trial_cust_limit=?,meta_verify_token=?,meta_app_secret=?,updated_at=? WHERE id=?")
              .bind(biz, String(b.owner_name || ""), String(b.phone || ""), email, st, plan, bCycle, fee, exp, tabsStr, allowedStr, nextInd, customDom, limitsStr, trialLimit, vt, sec, t, id).run();
            await env.MASTER_DB.prepare("UPDATE saas_users SET email=?,name=? WHERE tenant_id=? AND role='client_admin'").bind(email, biz, id).run();
            if (b.password && String(b.password).length >= 6) {
              const hash = await passwordHash(String(b.password));
              await env.MASTER_DB.prepare("UPDATE saas_users SET password_hash=? WHERE tenant_id=? AND role='client_admin'").bind(hash, id).run();
            }
            return jres({ ok: true, id });
          }
          const slug = String(b.slug || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
          if (!slug) return jres({ error: "Valid slug (letters/numbers only) is required" }, 400);
          let hash = "";
          let trSubId = "";
          let trSubStatus = "";
          if (Number(b.trial_id) > 0) {
            const trRow = await env.MASTER_DB.prepare("SELECT password_hash,autopay_verified,razorpay_sub_id,status FROM saas_trial_requests WHERE id=?").bind(Number(b.trial_id)).first();
            if (!trRow || trRow.status === "awaiting_autopay") {
              return jres({ error: "Trial blocked: Customer has not completed Razorpay AutoPay verification yet." }, 400);
            }
            if (b.password && String(b.password).length >= 6) {
              hash = await passwordHash(String(b.password));
            } else if (trRow.password_hash) {
              hash = trRow.password_hash;
            }
            trSubId = trRow.razorpay_sub_id || "";
            trSubStatus = (Number(trRow.autopay_verified) && trSubId) ? "active" : "";
          } else if (b.password && String(b.password).length >= 6) {
            hash = await passwordHash(String(b.password));
          }
          if (!hash) return jres({ error: "Password (min 6 chars) is required" }, 400);
          const avail = slotBindings(env);
          const usedRows = (await env.MASTER_DB.prepare("SELECT db_binding FROM tenants").all()).results || [];
          const used = new Set(usedRows.map(x => x.db_binding));
          const freeSlot = avail.find(s => !used.has(s));
          if (!freeSlot) return jres({ error: "All DB slots (C01-C06) are in use. Add more C07+ DB slots in wrangler.jsonc." }, 400);
          const vt = String(b.meta_verify_token || ("pvbot_" + slug + "_" + crypto.randomUUID().slice(0, 6))).trim();
          const rawSec = String(b.meta_app_secret || "").trim();
          const sec = rawSec ? await encryptSecret(rawSec, env) : "";
          const r2p = "tenants/" + slug + "/";
          const ins = await env.MASTER_DB.prepare(
            "INSERT INTO tenants(slug,business_name,owner_name,phone,email,db_binding,r2_prefix,status,plan_name,billing_cycle,monthly_fee,expires_at,enabled_tabs,allowed_packs,industry,custom_domain,limits_json,trial_cust_limit,meta_verify_token,meta_app_secret,razorpay_sub_id,razorpay_sub_status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
          ).bind(slug, biz, String(b.owner_name || ""), String(b.phone || ""), email, freeSlot, r2p, st, plan, bCycle, fee, exp, tabsStr, allowedStr, industryVal, customDom, limitsStr, trialLimit, vt, sec, trSubId, trSubStatus, t, t).run();
          const tid = Number(ins && ins.meta && ins.meta.last_row_id);
          await env.MASTER_DB.prepare("INSERT INTO saas_users(tenant_id,email,name,password_hash,role,active,created_at) VALUES(?,?,?,?, 'client_admin', 1, ?)")
            .bind(tid, email, biz, hash, t).run();
          const tRow = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE id=?").bind(tid).first();
          const tEnv = buildTenantEnv(env, tRow, base);
          await engineEnsureSchema(tEnv);
          await tEnv.DB.prepare("INSERT OR IGNORE INTO users(email,name,password_hash,role,active,created_at) VALUES(?,?,?,'admin',1,?)")
            .bind(email, biz, hash, t).run();
          if (b.pack_id) {
            const pk = INDUSTRY_PACKS.find(p => p.id === String(b.pack_id));
            if (pk) { try { await installIndustryPack(tEnv, "", pk); } catch (e) {} }
          }
          if (Number(b.trial_id) > 0) {
            try { await env.MASTER_DB.prepare("UPDATE saas_trial_requests SET status='created',tenant_id=? WHERE id=?").bind(tid, Number(b.trial_id)).run(); } catch (e) {}
          }
          return jres({ ok: true, id: tid, db_binding: freeSlot });
        }
        if (inner.match(/^\/api\/master\/tenants\/\d+\/status$/) && request.method === "POST") {
          const tid = Number(inner.split("/")[4]);
          const b = await request.json().catch(() => ({}));
          const st = ["active", "trial", "suspended"].includes(b.status) ? b.status : "suspended";
          await env.MASTER_DB.prepare("UPDATE tenants SET status=?,updated_at=? WHERE id=?").bind(st, now(), tid).run();
          return jres({ ok: true });
        }
        if (inner.match(/^\/api\/master\/tenants\/\d+\/broadcast-toggle$/) && request.method === "POST") {
          const tid = Number(inner.split("/")[4]);
          const cur = await env.MASTER_DB.prepare("SELECT enabled_tabs FROM tenants WHERE id=?").bind(tid).first();
          if (!cur) return jres({ error: "Client not found" }, 404);
          let tabs = {};
          try { tabs = JSON.parse(cur.enabled_tabs || "{}"); } catch (e) {}
          const nextOn = tabs.broadcast === false;
          tabs.broadcast = nextOn;
          await env.MASTER_DB.prepare("UPDATE tenants SET enabled_tabs=?,updated_at=? WHERE id=?").bind(JSON.stringify(tabs), now(), tid).run();
          return jres({ ok: true, broadcast_on: nextOn });
        }
        if (inner.match(/^\/api\/master\/tenants\/\d+\/clear-sessions$/) && request.method === "POST") {
          const tid = Number(inner.split("/")[4]);
          await env.MASTER_DB.prepare("DELETE FROM saas_sessions WHERE tenant_id=?").bind(tid).run();
          return jres({ ok: true });
        }
        if (inner.match(/^\/api\/master\/tenants\/\d+\/extend$/) && request.method === "POST") {
          const tid = Number(inner.split("/")[4]);
          const b = await request.json().catch(() => ({}));
          const days = Math.max(1, Math.min(3650, Number(b.days) || 30));
          const cur = await env.MASTER_DB.prepare("SELECT expires_at FROM tenants WHERE id=?").bind(tid).first();
          const next = Math.max(now(), Number((cur && cur.expires_at) || 0)) + days * 86400;
          await env.MASTER_DB.prepare("UPDATE tenants SET status='active',expires_at=?,updated_at=? WHERE id=?").bind(next, now(), tid).run();
          return jres({ ok: true, expires_at: next });
        }
        if (inner === "/api/master/autopay" && request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          const cur = await getAutoPayCfg(env);
          const kid = String(b.razorpay_key_id || cur.razorpay_key_id || "").trim();
          const ksec = await encryptSecret(String(b.razorpay_key_secret || "").trim() || cur.razorpay_key_secret || "", env);
          const wsec = await encryptSecret(String(b.razorpay_webhook_secret || "").trim() || cur.razorpay_webhook_secret || "", env);
          const gstin = String(b.gstin || cur.gstin || "33BQHPL4753K1ZL").trim().toUpperCase();
          const curReq = (cur.require_autopay_trial === undefined || cur.require_autopay_trial === null) ? 1 : Number(cur.require_autopay_trial);
          const reqAp = b.require_autopay_trial === undefined ? curReq : (Number(b.require_autopay_trial) ? 1 : 0);
          let fcmSa = cur.fcm_service_account || "";
          if (b.fcm_service_account !== undefined && String(b.fcm_service_account || "").trim()) {
            const rawFcm = String(b.fcm_service_account).trim();
            let parsed = null;
            try { parsed = JSON.parse(rawFcm); } catch (e) {}
            if (!parsed || !parsed.project_id || !parsed.client_email || !parsed.private_key) {
              return jres({ error: "Invalid Firebase Service Account JSON (requires project_id, client_email, private_key)" }, 400);
            }
            fcmSa = rawFcm;
          }
          const encFcmSa = await encryptSecret(fcmSa, env);
          await env.MASTER_DB.prepare(
            "INSERT INTO saas_autopay_cfg(id,razorpay_key_id,razorpay_key_secret,razorpay_webhook_secret,gstin,require_autopay_trial,fcm_service_account,updated_at) VALUES(1,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET razorpay_key_id=excluded.razorpay_key_id,razorpay_key_secret=excluded.razorpay_key_secret,razorpay_webhook_secret=excluded.razorpay_webhook_secret,gstin=excluded.gstin,require_autopay_trial=excluded.require_autopay_trial,fcm_service_account=excluded.fcm_service_account,updated_at=excluded.updated_at"
          ).bind(kid, ksec, wsec, gstin, reqAp, encFcmSa, now()).run();
          return jres({ ok: true, require_autopay_trial: reqAp, has_fcm: !!(fcmSa || env.FCM_SERVICE_ACCOUNT) });
        }
        if (inner === "/api/master/apk" && request.method === "POST") {
          if (!env.MEDIA) return jres({ error: "R2 MEDIA bucket is not configured" }, 400);
          const data = await request.arrayBuffer();
          if (!data || data.byteLength < 1024) return jres({ error: "Please select a valid .apk file" }, 400);
          if (data.byteLength > 80 * 1024 * 1024) return jres({ error: "APK exceeds 80 MB limit" }, 400);
          const r2Key = "saas-assets/DhanvaFlow.apk";
          await env.MEDIA.put(r2Key, data, { httpMetadata: { contentType: "application/vnd.android.package-archive" } });
          const cur = await getAutoPayCfg(env);
          const reqAp = (cur.require_autopay_trial === undefined || cur.require_autopay_trial === null) ? 1 : Number(cur.require_autopay_trial);
          await env.MASTER_DB.prepare(
            "INSERT INTO saas_autopay_cfg(id,razorpay_key_id,razorpay_key_secret,razorpay_webhook_secret,gstin,require_autopay_trial,apk_r2_key,apk_updated_at,updated_at) VALUES(1,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET apk_r2_key=excluded.apk_r2_key,apk_updated_at=excluded.apk_updated_at,updated_at=excluded.updated_at"
          ).bind(cur.razorpay_key_id || "", await encryptSecret(cur.razorpay_key_secret || "", env), await encryptSecret(cur.razorpay_webhook_secret || "", env), cur.gstin || "33BQHPL4753K1ZL", reqAp, r2Key, now(), now()).run();
          return jres({ ok: true, apk_updated_at: now(), size: data.byteLength });
        }
        if (inner === "/api/master/autopay-toggle" && request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          const cur = await getAutoPayCfg(env);
          const reqAp = Number(b.require_autopay_trial) ? 1 : 0;
          await env.MASTER_DB.prepare(
            "INSERT INTO saas_autopay_cfg(id,razorpay_key_id,razorpay_key_secret,razorpay_webhook_secret,gstin,require_autopay_trial,updated_at) VALUES(1,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET require_autopay_trial=excluded.require_autopay_trial,updated_at=excluded.updated_at"
          ).bind(cur.razorpay_key_id || "", await encryptSecret(cur.razorpay_key_secret || "", env), await encryptSecret(cur.razorpay_webhook_secret || "", env), cur.gstin || "33BQHPL4753K1ZL", reqAp, now()).run();
          return jres({ ok: true, require_autopay_trial: reqAp });
        }
        if (inner === "/api/master/meta-cfg" && request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          const cur = await getAutoPayCfg(env);
          const appId = b.meta_app_id !== undefined ? String(b.meta_app_id || "").trim() : (cur.meta_app_id || "");
          const secPlain = String(b.meta_app_secret || "").trim() || cur.meta_app_secret || "";
          const encSec = await encryptSecret(secPlain, env);
          const cfgId = b.meta_config_id !== undefined ? String(b.meta_config_id || "").trim() : (cur.meta_config_id || "");
          const vTok = b.meta_verify_token !== undefined ? (String(b.meta_verify_token || "").trim() || "dhanvaflow_meta_verify") : (cur.meta_verify_token || "dhanvaflow_meta_verify");
          await env.MASTER_DB.prepare(
            "INSERT INTO saas_autopay_cfg(id,razorpay_key_id,razorpay_key_secret,razorpay_webhook_secret,gstin,require_autopay_trial,meta_app_id,meta_app_secret,meta_config_id,meta_verify_token,updated_at) VALUES(1,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET meta_app_id=excluded.meta_app_id,meta_app_secret=excluded.meta_app_secret,meta_config_id=excluded.meta_config_id,meta_verify_token=excluded.meta_verify_token,updated_at=excluded.updated_at"
          ).bind(cur.razorpay_key_id || "", await encryptSecret(cur.razorpay_key_secret || "", env), await encryptSecret(cur.razorpay_webhook_secret || "", env), cur.gstin || "33BQHPL4753K1ZL", (cur.require_autopay_trial == null ? 1 : Number(cur.require_autopay_trial)), appId, encSec, cfgId, vTok, now()).run();
          return jres({ ok: true, meta: { app_id: appId, has_secret: !!secPlain, config_id: cfgId, verify_token: vTok } });
        }
        return jres({ error: "Not found" }, 404);
      }

      // Download Signed Android App APK (available to ANY signed-in user: Trial, Full, or Master Admin)
      if (inner === "/api/saas/apk" && request.method === "GET") {
        const cfg = await getAutoPayCfg(env);
        if (!cfg.apk_r2_key || !env.MEDIA) return jres({ error: "Android APK file is not uploaded by Admin yet." }, 404);
        const obj = await env.MEDIA.get(cfg.apk_r2_key);
        if (!obj) return jres({ error: "Android APK file missing in storage." }, 404);
        return new Response(obj.body, {
          headers: {
            "content-type": "application/vnd.android.package-archive",
            "content-disposition": 'attachment; filename="DhanvaFlow.apk"',
            "content-length": String(obj.size),
            "cache-control": "no-store"
          }
        });
      }

      // 8. Client Portal (tenant_id > 0)
      if (!tenant) return jres({ error: "Tenant account missing" }, 403);
      const apCfg = await getAutoPayCfg(env);
      const hasRazorpay = !!(apCfg.razorpay_key_id && apCfg.razorpay_key_secret);

      // Razorpay AutoPay Subscription Checkout API (allowed even while locked so client can self-renew!)
      if (inner === "/api/sub/create" && request.method === "POST") {
        if (!hasRazorpay) return jres({ error: "AutoPay is not configured by Admin yet." }, 400);
        const fee = Number(tenant.monthly_fee || 0);
        if (!(fee > 0)) return jres({ error: "Plan fee is 0 — contact Admin." }, 400);
        const isYr = String(tenant.billing_cycle || "monthly") === "yearly";
        let plans = {};
        try { plans = JSON.parse(apCfg.plans_json || "{}"); } catch (e) {}
        const amtPaise = Math.round(fee * 100);
        const planKey = (isYr ? "YR_INR_" : "INR_") + amtPaise;
        let planId = plans[planKey];
        if (!planId) {
          const pl = await rzpFetch(apCfg, "/plans", "POST", {
            period: isYr ? "yearly" : "monthly",
            interval: 1,
            item: { name: (tenant.plan_name || "WhatsApp CRM") + (isYr ? " Yearly (10% OFF)" : "") + " (Rs " + fee + (isYr ? "/yr)" : "/mo)"), amount: amtPaise, currency: "INR" }
          });
          planId = pl.id;
          plans[planKey] = planId;
          await env.MASTER_DB.prepare("UPDATE saas_autopay_cfg SET plans_json=?,updated_at=? WHERE id=1").bind(JSON.stringify(plans), now()).run();
        }
        const sub = await rzpFetch(apCfg, "/subscriptions", "POST", {
          plan_id: planId,
          total_count: isYr ? 10 : 60,
          customer_notify: 1,
          notes: { tenant_id: String(tenant.id), slug: tenant.slug, billing_cycle: isYr ? "yearly" : "monthly" }
        });
        await env.MASTER_DB.prepare("UPDATE tenants SET razorpay_sub_id=?,updated_at=? WHERE id=?").bind(sub.id, now(), tenant.id).run();
        return jres({ key_id: apCfg.razorpay_key_id, subscription_id: sub.id, short_url: sub.short_url, plan_name: tenant.plan_name, billing_cycle: isYr ? "yearly" : "monthly" });
      }
      if (inner === "/api/sub/verify" && request.method === "POST") {
        if (!hasRazorpay) return jres({ error: "AutoPay not configured" }, 400);
        const b = await request.json().catch(() => ({}));
        const pid = String(b.razorpay_payment_id || "");
        const sid = String(b.razorpay_subscription_id || "");
        const sig = String(b.razorpay_signature || "");
        const expected = await hmacSha256Hex(apCfg.razorpay_key_secret, pid + "|" + sid);
        if (!safeEqual(sig, expected)) return jres({ error: "Payment signature mismatch" }, 400);
        const addDays = String(tenant.billing_cycle || "monthly") === "yearly" ? 366 : 32;
        const nextExp = Math.max(now(), Number(tenant.expires_at || 0)) + addDays * 86400;
        await env.MASTER_DB.prepare("UPDATE tenants SET status='active',expires_at=?,razorpay_sub_id=?,razorpay_sub_status='active',updated_at=? WHERE id=?")
          .bind(nextExp, sid, now(), tenant.id).run();
        await env.MASTER_DB.prepare("INSERT OR IGNORE INTO saas_payments(tenant_id,razorpay_payment_id,razorpay_sub_id,amount,currency,status,raw_json,created_at) VALUES(?,?,?,?,?,?,?,?)")
          .bind(tenant.id, pid, sid, Number(tenant.monthly_fee || 0), "INR", "captured", JSON.stringify(b).slice(0, 2000), now()).run();
        return jres({ ok: true, expires_at: nextExp });
      }

      // Enforce Active / Expiry status
      if (!isTenantActive(tenant)) {
        if (inner.startsWith("/api/")) return jres({ error: "Subscription expired or locked. Renew via AutoPay to continue." }, 402);
        return hres(renderLockedHtml(base, tenant, user, hasRazorpay), 200);
      }

      // 100 Unique Customers Trial Limit: Inbound still saves to DB, but Outgoing Replies lock until upgrade!
      const trialState = await getTrialUsage(env, tenant);
      if (inner.startsWith("/api/") && trialState.locked && isTrialSendBlockedPath(inner, request.method)) {
        return jres({
          error: "100 Unique Customers free trial limit reached (" + trialState.count + "/" + trialState.limit + "). New incoming messages are still saving to your Inbox — activate your plan to reply!",
          code: "TRIAL_LIMIT_REACHED"
        }, 402);
      }

      // Enforce Per-Tab API Permissions
      if (inner.startsWith("/api/") && !tenantCanAccessApi(tenant, inner)) {
        return jres({ error: "This module is disabled in your current plan." }, 403);
      }

      // Serve Tenant Dashboard HTML with Client Shell (Prefix + Disabled Tabs Hidden + AutoPay Pill + Trial Counter + Plan Limits)
      const limits = getTenantLimits(tenant);
      if (inner === "/" || inner === "/index.html") {
        const tNow = now();
        const sess = (await env.MASTER_DB.prepare("SELECT device_type FROM saas_sessions WHERE tenant_id=? AND expires_at>? AND COALESCE(NULLIF(last_seen_at,0),created_at)>?").bind(tenant.id, tNow, tNow - 43200).all()).results || [];
        const devUsage = { web: sess.filter(s => s.device_type !== "mobile").length, mobile: sess.filter(s => s.device_type === "mobile").length, total: sess.length };
        const appShell = getSplitBundle("app:" + (base || ""), APP, (base || "") + "/app.js").html;
        return hres(injectClientHtml(appShell, base, tenant, user, hasRazorpay, trialState, !!apCfg.apk_r2_key, { limits, devices: devUsage }));
      }

      // Handle Live Inbox WebSocket Upgrade via per-tenant Durable Object Hub
      if (inner === "/api/saas/ws") {
        if (String(request.headers.get("upgrade") || "").toLowerCase() !== "websocket") {
          return new Response("Expected WebSocket Upgrade", { status: 426 });
        }
        if (!env.INBOX_HUB || typeof env.INBOX_HUB.idFromName !== "function") {
          return new Response("WebSocket Hub unavailable", { status: 503 });
        }
        const stub = env.INBOX_HUB.get(env.INBOX_HUB.idFromName("tenant:" + tenant.slug));
        return await stub.fetch(request);
      }

      // Handle `/api/me`, Storage Usage, and Client Ready Industry Flows directly from SaaS auth
      if (inner === "/api/me") {
        return jres({ id: user.id, email: user.email, name: user.name, role: "admin" });
      }
      if (inner === "/api/saas/storage-usage" && request.method === "GET") {
        return jres(await getTenantR2Stats(env, tenant));
      }
      if (inner === "/api/saas/industry-packs" && request.method === "GET") {
        let allowed = [];
        try { const a = JSON.parse(tenant.allowed_packs || "[]"); if (Array.isArray(a)) allowed = a; } catch (e) {}
        return jres(publicIndustrySummary().filter(p => allowed.includes(p.id)));
      }
      if (inner === "/api/saas/install-pack" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const packId = String(b.pack_id || "");
        let allowed = [];
        try { const a = JSON.parse(tenant.allowed_packs || "[]"); if (Array.isArray(a)) allowed = a; } catch (e) {}
        if (!allowed.includes(packId)) return jres({ error: "This industry flow is not enabled for your account. Contact Admin." }, 403);
        const pk = INDUSTRY_PACKS.find(p => p.id === packId);
        if (!pk) return jres({ error: "Industry flow not found" }, 404);
        const tEnv = buildTenantEnv(env, tenant, base);
        await engineEnsureSchema(tEnv);
        const fCnt = await tEnv.DB.prepare("SELECT COUNT(*) AS n FROM flows").first();
        if (Number((fCnt && fCnt.n) || 0) >= limits.max_flows) {
          return jres({ error: "Plan limit: Max " + limits.max_flows + " automation flow(s) allowed on your " + (tenant.plan_name || "Starter") + " plan. Upgrade to add more flows!" }, 403);
        }
        const flowId = await installIndustryPack(tEnv, String(b.phone_number_id || ""), pk);
        return jres({ ok: true, flow_id: flowId });
      }
      if (inner === "/api/saas/change-password" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const cur = String(b.current_password || "");
        const nw = String(b.new_password || "");
        if (!cur || nw.length < 6) return jres({ error: "Current password & new password (min 6 chars) required" }, 400);
        if (!(await passwordVerify(cur, user.password_hash))) return jres({ error: "Current password is incorrect" }, 403);
        const nextHash = await passwordHash(nw);
        await env.MASTER_DB.prepare("UPDATE saas_users SET password_hash=? WHERE id=?").bind(nextHash, user.id).run();
        try {
          const tEnv = buildTenantEnv(env, tenant, base);
          await engineEnsureSchema(tEnv);
          await tEnv.DB.prepare("UPDATE users SET password_hash=? WHERE email=?").bind(nextHash, user.email).run();
        } catch (e) {}
        return jres({ ok: true });
      }

      if (inner === "/api/saas/website") {
        if (request.method === "GET") {
          const site = resolveTenantSite(tenant);
          return jres({
            site,
            public_path: (base || "") + "/s/" + (tenant.slug || ""),
            custom_domain: tenant.custom_domain || "",
            themes: Object.values(WEBSITE_THEMES),
            free_themes: Object.values(COMMUNITY_FREE_THEMES),
            industries: Object.values(INDUSTRY_SITE_PRESETS).map(p => ({ id: p.id, icon: p.icon, badge: p.badge, headline: p.headline, tagline: p.tagline, about: p.about, ctaLabel: p.ctaLabel, accent: p.accent, packages: p.packages }))
          });
        }
        if (request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          let prevCfg = {};
          try { prevCfg = JSON.parse(tenant.website_json || "{}"); } catch (e) { prevCfg = {}; }
          const nextInd = (b.industry && INDUSTRY_SITE_PRESETS[String(b.industry).toLowerCase()]) ? String(b.industry).toLowerCase() : (tenant.industry || "");
          const pkgs = Array.isArray(b.packages) ? b.packages.slice(0, 50).map(x => {
            const rawF = Array.isArray(x && x.features) ? x.features : String((x && x.features) || "").split(/\r?\n/);
            return {
              name: String((x && x.name) || "").trim().slice(0, 90),
              price: String((x && x.price) || "").trim().slice(0, 40),
              tag: String((x && x.tag) || "").trim().slice(0, 40),
              desc: String((x && x.desc) || "").trim().slice(0, 260),
              features: rawF.map(f => String(f || "").trim().slice(0, 140)).filter(Boolean).slice(0, 20)
            };
          }).filter(x => x.name) : prevCfg.packages;
          const cleanGallery = Array.isArray(b.gallery) ? b.gallery.slice(0, 600).map(g => {
            const imgs = toGdriveImgUrls((g && (g.id || g.url || g.thumb)) || "", 900);
            if (!imgs) return null;
            return {
              id: imgs.id || "",
              url: imgs.thumb,
              thumb: imgs.thumb,
              fallback: imgs.fallback,
              album: String((g && g.album) || "Portfolio").trim().slice(0, 60) || "Portfolio",
              caption: String((g && g.caption) || "").trim().slice(0, 140)
            };
          }).filter(Boolean) : (prevCfg.gallery || []);
          const cleanVideos = Array.isArray(b.videos) ? b.videos.slice(0, 60).map(v => {
            const emb = toVideoEmbed((v && (v.url || v.id)) || "");
            if (!emb) return null;
            return {
              id: emb.id || "",
              kind: emb.kind,
              url: String((v && v.url) || emb.embedUrl || emb.src || "").slice(0, 320),
              embedUrl: emb.embedUrl,
              src: emb.src,
              title: String((v && v.title) || "Showcase Video").trim().slice(0, 120) || "Showcase Video",
              category: String((v && v.category) || "Highlights").trim().slice(0, 50) || "Highlights"
            };
          }).filter(Boolean) : (prevCfg.videos || []);
          const cleanClients = Array.isArray(b.clients) ? b.clients.slice(0, 60).map(c => ({
            name: String((c && c.name) || "").trim().slice(0, 60),
            tag: String((c && c.tag) || "Wedding").trim().slice(0, 40) || "Wedding",
            folder_url: String((c && c.folder_url) || "").trim().slice(0, 320),
            cover: String((c && c.cover) || "").trim().slice(0, 320)
          })).filter(c => c.name) : (prevCfg.clients || []);
          let customTheme = prevCfg.custom_theme || undefined;
          if (b.custom_theme !== undefined) {
            customTheme = (b.custom_theme && typeof b.custom_theme === "object") ? b.custom_theme : undefined;
          }
          const cfg = {
            theme_id: String(b.theme_id !== undefined ? b.theme_id : (prevCfg.theme_id || "")).trim().slice(0, 40),
            custom_theme: customTheme,
            custom_css: String(b.custom_css !== undefined ? b.custom_css : (prevCfg.custom_css || "")).slice(0, 6000),
            custom_html: String(b.custom_html !== undefined ? b.custom_html : (prevCfg.custom_html || "")).slice(0, 200000),
            custom_buttons: Array.isArray(b.custom_buttons) ? b.custom_buttons.slice(0, 5).map(btn => ({
              label: String((btn && btn.label) || "").trim().slice(0, 40),
              style: String((btn && btn.style) || "outline") === "primary" ? "primary" : "outline",
              action: ["tab_packages", "tab_gallery", "tab_videos", "book", "popup", "url"].includes(String((btn && btn.action) || "")) ? String(btn.action) : "tab_packages",
              target: String((btn && btn.target) || "").trim().slice(0, 320),
              detail: String((btn && btn.detail) || "").trim().slice(0, 2000)
            })).filter(btn => btn.label) : (prevCfg.custom_buttons || []),
            hero_image: String(b.hero_image !== undefined ? b.hero_image : (prevCfg.hero_image || "")).trim().slice(0, 320),
            packages_tab_label: String(b.packages_tab_label !== undefined ? b.packages_tab_label : (prevCfg.packages_tab_label || "")).trim().slice(0, 40),
            gallery_tab_label: String(b.gallery_tab_label !== undefined ? b.gallery_tab_label : (prevCfg.gallery_tab_label || "")).trim().slice(0, 40),
            videos_tab_label: String(b.videos_tab_label !== undefined ? b.videos_tab_label : (prevCfg.videos_tab_label || "")).trim().slice(0, 40),
            gallery_title: String(b.gallery_title !== undefined ? b.gallery_title : (prevCfg.gallery_title || "")).trim().slice(0, 90),
            gallery_subtitle: String(b.gallery_subtitle !== undefined ? b.gallery_subtitle : (prevCfg.gallery_subtitle || "")).trim().slice(0, 180),
            videos_title: String(b.videos_title !== undefined ? b.videos_title : (prevCfg.videos_title || "")).trim().slice(0, 90),
            videos_subtitle: String(b.videos_subtitle !== undefined ? b.videos_subtitle : (prevCfg.videos_subtitle || "")).trim().slice(0, 180),
            gdrive_folder_url: String(b.gdrive_folder_url !== undefined ? b.gdrive_folder_url : (prevCfg.gdrive_folder_url || "")).trim().slice(0, 320),
            clients: cleanClients,
            gallery: cleanGallery,
            videos: cleanVideos,
            headline: String(b.headline !== undefined ? b.headline : (prevCfg.headline || "")).trim().slice(0, 140),
            tagline: String(b.tagline !== undefined ? b.tagline : (prevCfg.tagline || "")).trim().slice(0, 280),
            about: String(b.about !== undefined ? b.about : (prevCfg.about || "")).trim().slice(0, 320),
            cta_label: String(b.cta_label !== undefined ? b.cta_label : (prevCfg.cta_label || "")).trim().slice(0, 60),
            phone: String(b.phone !== undefined ? b.phone : (prevCfg.phone || "")).replace(/\D+/g, "").slice(0, 16),
            accent: /^#[0-9a-fA-F]{6}$/.test(String(b.accent || "")) ? b.accent : (b.accent === "" ? "" : (prevCfg.accent || "")),
            packages: pkgs
          };
          await env.MASTER_DB.prepare("UPDATE tenants SET industry=?,website_json=?,updated_at=? WHERE id=?")
            .bind(nextInd, JSON.stringify(cfg), now(), tenant.id).run();
          tenant.industry = nextInd;
          tenant.website_json = JSON.stringify(cfg);
          return jres({ ok: true, site: resolveTenantSite(tenant) });
        }
      }

      if (inner === "/api/saas/website/gdrive-sync" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const mediaType = String(b.media_type || "photo").toLowerCase();
        const folderUrl = String(b.folder_url || "").trim();
        const linksText = String(b.links_text || "").trim();
        const album = String(b.album || (mediaType === "video" ? "Highlights" : "Portfolio")).trim().slice(0, 60) || "Portfolio";
        const tag = String(b.tag || "Wedding").trim().slice(0, 40) || "Wedding";
        const mode = String(b.mode || "merge").toLowerCase();
        if (!folderUrl && !linksText) {
          return jres({ error: "Paste a public Google Drive folder link OR share links." }, 400);
        }
        let prevCfg = {};
        try { prevCfg = JSON.parse(tenant.website_json || "{}"); } catch (e) { prevCfg = {}; }
        if (mediaType === "video") {
          let vFetched = [];
          if (folderUrl) {
            const vr = await fetchPublicGdriveFolderVideos(folderUrl, album, String(env.GDRIVE_API_KEY || ""));
            vFetched = vFetched.concat(vr.items);
          }
          if (linksText) {
            vFetched = vFetched.concat(parseVideoLinksText(linksText, album));
          }
          if (!vFetched.length) {
            return jres({ error: "No supported Drive, YouTube, Vimeo or MP4 videos found." }, 400);
          }
          const prevV = mode === "replace" ? [] : (Array.isArray(prevCfg.videos) ? prevCfg.videos : []);
          const vMerged = [];
          const vSeen = new Set();
          for (const item of prevV.concat(vFetched)) {
            const k = item.id || item.src || item.url;
            if (!k || vSeen.has(k)) continue;
            vSeen.add(k);
            vMerged.push(item);
            if (vMerged.length >= 60) break;
          }
          const nextCfg = Object.assign({}, prevCfg, { videos: vMerged });
          await env.MASTER_DB.prepare("UPDATE tenants SET website_json=?,updated_at=? WHERE id=?")
            .bind(JSON.stringify(nextCfg), now(), tenant.id).run();
          tenant.website_json = JSON.stringify(nextCfg);
          return jres({ ok: true, added: vFetched.length, total: vMerged.length, site: resolveTenantSite(tenant) });
        }
        let fetched = [];
        if (folderUrl) {
          const res = await fetchPublicGdriveFolderImages(folderUrl, album, String(env.GDRIVE_API_KEY || ""));
          fetched = fetched.concat(res.items);
          if (!res.items.length && !linksText) {
            return jres({ error: "No public photos found in this Google Drive folder. Check Sharing -> Anyone with link -> Viewer, or paste individual image share links below." }, 400);
          }
        }
        if (linksText) {
          fetched = fetched.concat(parseGdriveLinksText(linksText, album));
        }
        const prevGal = Array.isArray(prevCfg.gallery) ? prevCfg.gallery : [];
        let existing = prevGal;
        if (mode === "replace") existing = [];
        else if (mode === "replace_album") existing = prevGal.filter(x => String((x && x.album) || "").toLowerCase() !== album.toLowerCase());
        const merged = [];
        const seen = new Set();
        for (const item of existing.concat(fetched)) {
          const key = (String(item.album || "Portfolio").toLowerCase() + "|" + (item.id || item.thumb || item.url));
          if (!item || !(item.id || item.thumb || item.url) || seen.has(key)) continue;
          seen.add(key);
          merged.push(item);
          if (merged.length >= 600) break;
        }
        const prevClients = (mode === "replace" ? [] : (Array.isArray(prevCfg.clients) ? prevCfg.clients : [])).slice(0, 60);
        const cIdx = prevClients.findIndex(c => String((c && c.name) || "").toLowerCase() === album.toLowerCase());
        const cEntry = { name: album, tag, folder_url: folderUrl || (cIdx >= 0 ? (prevClients[cIdx].folder_url || "") : "") };
        if (cIdx >= 0) prevClients[cIdx] = cEntry;
        else if (prevClients.length < 60) prevClients.push(cEntry);
        const added = Math.max(0, fetched.length);
        const nextCfg = Object.assign({}, prevCfg, {
          gdrive_folder_url: folderUrl || prevCfg.gdrive_folder_url || "",
          clients: prevClients,
          gallery: merged
        });
        await env.MASTER_DB.prepare("UPDATE tenants SET website_json=?,updated_at=? WHERE id=?")
          .bind(JSON.stringify(nextCfg), now(), tenant.id).run();
        tenant.website_json = JSON.stringify(nextCfg);
        return jres({ ok: true, added, total: merged.length, clients_count: prevClients.length, site: resolveTenantSite(tenant) });
      }

      if (inner === "/api/saas/website/import-theme" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const extUrl = String(b.url || "").trim();
        let raw = String(b.content || "");
        let fname = String(b.filename || extUrl || "").toLowerCase();
        if (extUrl) {
          if (!/^https?:\/\/[^\s"'<>]+$/i.test(extUrl)) return jres({ error: "Enter a valid http(s) URL" }, 400);
          const r = await fetch(extUrl, { headers: { "user-agent": "DhanvaFlow-ThemeLoader/1.0" } });
          if (!r.ok) return jres({ error: "Failed to fetch external theme URL (HTTP " + r.status + ")" }, 400);
          raw = await r.text();
          const ct = String(r.headers.get("content-type") || "").toLowerCase();
          if (ct.includes("json")) fname = "theme.json";
          else if (ct.includes("css")) fname = "theme.css";
          else if (ct.includes("html")) fname = "index.html";
        }
        const trimmed = raw.trim();
        if (!trimmed) return jres({ error: "Theme content is empty" }, 400);
        if (fname.endsWith(".json") || (trimmed.startsWith("{") && trimmed.endsWith("}"))) {
          try {
            const obj = JSON.parse(trimmed);
            return jres({ ok: true, format: "json", custom_theme: obj });
          } catch (e) {
            return jres({ error: "Invalid JSON theme file" }, 400);
          }
        }
        if (fname.endsWith(".html") || fname.endsWith(".htm") || /<!doctype\s+html|<html\b|<body\b/i.test(trimmed)) {
          return jres({ ok: true, format: "html", custom_html: trimmed.slice(0, 200000) });
        }
        return jres({ ok: true, format: "css", custom_css: trimmed.slice(0, 6000) });
      }

      if (inner === "/api/saas/store-integrations") {
        if (request.method === "GET") {
          const parsedRaw = (() => { try { return JSON.parse(tenant.store_cfg_json || "{}"); } catch (e) { return {}; } })();
          const hadKey = Boolean(parsedRaw && parsedRaw.secret_key);
          const cfg = normalizeStoreCfg(tenant.store_cfg_json, true);
          if (!hadKey) {
            await env.MASTER_DB.prepare("UPDATE tenants SET store_cfg_json=?,updated_at=? WHERE id=?")
              .bind(JSON.stringify(cfg), now(), tenant.id).run();
            tenant.store_cfg_json = JSON.stringify(cfg);
          }
          const tEnv = buildTenantEnv(env, tenant, base, apCfg);
          await engineEnsureSchema(tEnv);
          const [flowsRes, tplsRes, evRes] = await Promise.all([
            tEnv.DB.prepare("SELECT id,name,status FROM flows ORDER BY id DESC LIMIT 40").all().catch(() => ({ results: [] })),
            tEnv.DB.prepare("SELECT name,language,status FROM templates WHERE status='APPROVED' ORDER BY name ASC LIMIT 80").all().catch(() => ({ results: [] })),
            env.MASTER_DB.prepare("SELECT * FROM store_webhook_events WHERE tenant_id=? ORDER BY id DESC LIMIT 20").bind(tenant.id).all().catch(() => ({ results: [] }))
          ]);
          const origin = new URL(request.url).origin;
          const whBase = origin + (base || "") + "/wh-store/" + encodeURIComponent(tenant.slug);
          return jres({
            cfg,
            urls: {
              shopify: whBase + "/shopify?key=" + encodeURIComponent(cfg.secret_key),
              woocommerce: whBase + "/woocommerce?key=" + encodeURIComponent(cfg.secret_key),
              custom: whBase + "/custom?key=" + encodeURIComponent(cfg.secret_key)
            },
            flows: flowsRes.results || [],
            templates: tplsRes.results || [],
            events: evRes.results || []
          });
        }
        if (request.method === "POST") {
          const b = await request.json().catch(() => ({}));
          const prev = normalizeStoreCfg(tenant.store_cfg_json, true);
          const nextIn = Object.assign({}, prev, b);
          if (b.regenerate_key) nextIn.secret_key = crypto.randomUUID().replace(/-/g, "").slice(0, 24);
          else nextIn.secret_key = prev.secret_key;
          const cfg = normalizeStoreCfg(nextIn, true);
          await env.MASTER_DB.prepare("UPDATE tenants SET store_cfg_json=?,updated_at=? WHERE id=?")
            .bind(JSON.stringify(cfg), now(), tenant.id).run();
          tenant.store_cfg_json = JSON.stringify(cfg);
          const origin = new URL(request.url).origin;
          const whBase = origin + (base || "") + "/wh-store/" + encodeURIComponent(tenant.slug);
          return jres({
            ok: true,
            cfg,
            urls: {
              shopify: whBase + "/shopify?key=" + encodeURIComponent(cfg.secret_key),
              woocommerce: whBase + "/woocommerce?key=" + encodeURIComponent(cfg.secret_key),
              custom: whBase + "/custom?key=" + encodeURIComponent(cfg.secret_key)
            }
          });
        }
      }

      if (inner === "/api/saas/store-integrations/test" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const platform = ["shopify", "woocommerce", "custom"].includes(String(b.platform || "").toLowerCase()) ? String(b.platform).toLowerCase() : "shopify";
        const phone = String(b.phone || tenant.phone || "").replace(/\D+/g, "");
        if (phone.length < 10) return jres({ error: "Enter a 10-digit WhatsApp test phone number" }, 400);
        const cfg = normalizeStoreCfg(tenant.store_cfg_json, true);
        const pCfg = cfg[platform] || {};
        const evKey = String(b.event_key || (pCfg.events && Object.keys(pCfg.events)[0]) || "");
        const rule = (pCfg.events && pCfg.events[evKey]) || { action: "text", text: "Test order notification from {{business}} (#{{order_id}})" };
        const tEnv = buildTenantEnv(env, tenant, base, apCfg);
        const res = await engineTriggerStoreAction(tEnv, {
          phone,
          name: String(b.name || "Test Customer").slice(0, 60),
          platform,
          eventName: evKey || "test",
          orderId: String(b.order_id || "TEST-1001"),
          items: "Sample Item x1",
          total: "Rs 1,499",
          status: "Confirmed",
          carrier: "India Post",
          trackingNumber: "EM123456789IN",
          trackingUrl: (new URL(request.url).origin) + (base || "") + "/s/" + tenant.slug,
          storeUrl: (new URL(request.url).origin) + (base || "") + "/s/" + tenant.slug,
          summaryNote: "[TEST " + platform.toUpperCase() + " • " + evKey + "] #TEST-1001 • Sample Item x1 • Rs 1,499",
          action: rule.action === "off" ? "text" : rule.action,
          messageText: rule.text,
          templateName: rule.template_name,
          flowId: rule.flow_id
        });
        try {
          await env.MASTER_DB.prepare(
            "INSERT INTO store_webhook_events(tenant_id,platform,event_name,customer_phone,customer_name,order_ref,amount,status,detail,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)"
          ).bind(tenant.id, platform, "test:" + evKey, phone, String(b.name || "Test Customer"), String(b.order_id || "TEST-1001"), "Rs 1,499", String(res.status || "ok"), String(res.detail || "").slice(0, 240), now()).run();
        } catch (e) {}
        return jres(res);
      }

      // Multi-Courier Partner Hub APIs
      if (inner === "/api/saas/couriers" && request.method === "GET") {
        const ck = await ensureTenantCourierKey(env, tenant);
        const origin = new URL(request.url).origin;
        const conns = (await env.MASTER_DB.prepare("SELECT * FROM courier_connections WHERE tenant_id=?").bind(tenant.id).all()).results || [];
        const evs = (await env.MASTER_DB.prepare("SELECT * FROM courier_events WHERE tenant_id=? ORDER BY id DESC LIMIT 40").bind(tenant.id).all()).results || [];
        const connMap = {};
        for (const c of conns) {
          let creds = {}, notify = defaultAutoNotifyCfg();
          try { creds = JSON.parse((await decryptSecret(c.creds_json || "{}", env)) || "{}"); } catch (e) {}
          try { notify = Object.assign(notify, JSON.parse(c.auto_notify_json || "{}")); } catch (e) {}
          const safeCreds = {};
          for (const k of Object.keys(creds)) {
            safeCreds[k] = /pass|token|secret|key/i.test(k) ? (creds[k] ? "••••••••" : "") : creds[k];
          }
          connMap[c.partner_id] = {
            enabled: Number(c.enabled) === 1,
            has_creds: Object.values(creds).some(Boolean),
            creds_preview: safeCreds,
            auto_notify: notify,
            last_test_ok: Number(c.last_test_ok) === 1,
            last_test_msg: c.last_test_msg || "",
            updated_at: Number(c.updated_at || 0)
          };
        }
        const stageCounts = { manifested: 0, picked_up: 0, in_transit: 0, out_for_delivery: 0, delivered: 0, ndr: 0, rto: 0 };
        const stRows = (await env.MASTER_DB.prepare("SELECT norm_status, COUNT(*) AS n FROM courier_events WHERE tenant_id=? GROUP BY norm_status").bind(tenant.id).all()).results || [];
        for (const r of stRows) {
          if (stageCounts[r.norm_status] !== undefined) stageCounts[r.norm_status] = Number(r.n || 0);
        }
        const partners = COURIER_PARTNERS.map(p => Object.assign({}, p, {
          webhook_url: origin + (base || "") + "/wh-courier/" + encodeURIComponent(tenant.slug) + "/" + p.id + "?key=" + encodeURIComponent(ck),
          connection: connMap[p.id] || { enabled: false, has_creds: false, creds_preview: {}, auto_notify: defaultAutoNotifyCfg(), last_test_ok: false, last_test_msg: "" }
        }));
        return jres({ partners, events: evs, stage_counts: stageCounts, webhook_key: ck });
      }

      if (inner === "/api/saas/couriers/save" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const partnerId = String(b.partner_id || "").toLowerCase().trim();
        const def = COURIER_PARTNERS.find(p => p.id === partnerId);
        if (!def) return jres({ error: "Unknown courier partner" }, 400);
        const cur = await env.MASTER_DB.prepare("SELECT * FROM courier_connections WHERE tenant_id=? AND partner_id=?").bind(tenant.id, partnerId).first();
        let prevCreds = {};
        try { prevCreds = JSON.parse((await decryptSecret((cur && cur.creds_json) || "{}", env)) || "{}"); } catch (e) {}
        const inCreds = (b.creds && typeof b.creds === "object") ? b.creds : {};
        const nextCreds = Object.assign({}, prevCreds);
        for (const f of def.authFields) {
          if (inCreds[f.key] !== undefined) {
            const val = String(inCreds[f.key] || "").trim();
            if (val && val !== "••••••••") nextCreds[f.key] = val.slice(0, 500);
            else if (val === "") delete nextCreds[f.key];
          }
        }
        const autoNotify = Object.assign(defaultAutoNotifyCfg(), (b.auto_notify && typeof b.auto_notify === "object") ? b.auto_notify : {});
        const enabled = b.enabled === false ? 0 : 1;
        let testOk = Number((cur && cur.last_test_ok) || 0);
        let testMsg = String((cur && cur.last_test_msg) || "");
        if (b.test) {
          const tRes = await testAndLoginPartner(partnerId, nextCreds);
          testOk = tRes.ok ? 1 : 0;
          testMsg = String(tRes.error || tRes.detail || (tRes.ok ? "Connected" : "Failed")).slice(0, 200);
          if (tRes.ok && tRes.token) nextCreds.token = tRes.token;
          if (!tRes.ok) {
            const encCredsFail = await encryptSecret(JSON.stringify(nextCreds), env);
            await env.MASTER_DB.prepare(
              "INSERT INTO courier_connections(tenant_id,partner_id,enabled,creds_json,auto_notify_json,last_test_ok,last_test_msg,updated_at) VALUES(?,?,?,?,?,0,?,?) ON CONFLICT(tenant_id,partner_id) DO UPDATE SET enabled=excluded.enabled,creds_json=excluded.creds_json,auto_notify_json=excluded.auto_notify_json,last_test_ok=0,last_test_msg=excluded.last_test_msg,updated_at=excluded.updated_at"
            ).bind(tenant.id, partnerId, enabled, encCredsFail, JSON.stringify(autoNotify), testMsg, now()).run();
            return jres({ ok: false, error: testMsg }, 400);
          }
        } else {
          testOk = 1;
          testMsg = enabled ? "Saved & Ready" : "Paused";
        }
        const encCredsOk = await encryptSecret(JSON.stringify(nextCreds), env);
        await env.MASTER_DB.prepare(
          "INSERT INTO courier_connections(tenant_id,partner_id,enabled,creds_json,auto_notify_json,last_test_ok,last_test_msg,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(tenant_id,partner_id) DO UPDATE SET enabled=excluded.enabled,creds_json=excluded.creds_json,auto_notify_json=excluded.auto_notify_json,last_test_ok=excluded.last_test_ok,last_test_msg=excluded.last_test_msg,updated_at=excluded.updated_at"
        ).bind(tenant.id, partnerId, enabled, encCredsOk, JSON.stringify(autoNotify), testOk, testMsg, now()).run();
        return jres({ ok: true, partner_id: partnerId, last_test_ok: testOk === 1, last_test_msg: testMsg });
      }

      if (inner === "/api/saas/couriers/track" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const partnerId = String(b.partner_id || "universal").toLowerCase().trim();
        const awb = String(b.awb || "").trim();
        if (!awb) return jres({ error: "Enter AWB / tracking number" }, 400);
        const cur = await env.MASTER_DB.prepare("SELECT * FROM courier_connections WHERE tenant_id=? AND partner_id=?").bind(tenant.id, partnerId).first();
        let creds = {};
        try { creds = JSON.parse((await decryptSecret((cur && cur.creds_json) || "{}", env)) || "{}"); } catch (e) {}
        const tRes = await testAndLoginPartner(partnerId, creds, awb);
        const trackUrl = buildCarrierTrackUrl(partnerId, awb, creds.custom_track_url || "");
        return jres({ ok: tRes.ok, awb, partner_id: partnerId, tracking_url: trackUrl, detail: tRes.detail || tRes.error || "", tracking: tRes.tracking || null });
      }

      if (inner === "/api/saas/couriers/test-webhook" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const partnerId = String(b.partner_id || "shiprocket").toLowerCase().trim();
        const stage = String(b.stage || "out_for_delivery").trim();
        const phone = String(b.phone || tenant.phone || "").replace(/\D+/g, "");
        if (phone.length < 10) return jres({ error: "Enter a 10-digit WhatsApp test phone number" }, 400);
        const def = COURIER_PARTNERS.find(p => p.id === partnerId) || { name: partnerId };
        const awb = String(b.awb || "DFTEST" + String(Math.floor(100000 + Math.random() * 899999)));
        const trackUrl = buildCarrierTrackUrl(partnerId, awb);
        const alertTxt = buildCourierAlertText(stage, {
          name: "Test Customer",
          carrier: def.name,
          awb,
          location: "Chennai Hub",
          rawStatus: courierStageLabel(stage),
          trackingUrl: trackUrl,
          business: tenant.business_name || "Our Store"
        });
        const tEnv = buildTenantEnv(env, tenant, base, apCfg);
        const res = await engineTriggerStoreAction(tEnv, {
          phone,
          name: "Test Customer",
          platform: partnerId,
          eventName: stage,
          orderId: awb,
          status: courierStageLabel(stage),
          carrier: def.name,
          trackingNumber: awb,
          trackingUrl: trackUrl,
          summaryNote: `[TEST COURIER • ${def.name}] AWB ${awb} • ${courierStageLabel(stage)}`,
          action: "text",
          messageText: alertTxt
        });
        try {
          await env.MASTER_DB.prepare(
            "INSERT INTO courier_events(tenant_id,partner_id,sub_carrier,awb,order_ref,customer_phone,customer_name,norm_status,raw_status,location,tracking_url,notify_status,detail,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
          ).bind(tenant.id, partnerId, def.name, awb, "TEST", phone, "Test Customer", stage, courierStageLabel(stage), "Chennai Hub", trackUrl, String(res.status || "ok"), String(res.detail || "").slice(0, 200), now()).run();
        } catch (e) {}
        return jres(Object.assign({ ok: res.ok, tracking_url: trackUrl }, res));
      }

      if (inner === "/api/fcm/unregister" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const tok = String(b.token || "").trim();
        if (tok) {
          try {
            const tEnv = buildTenantEnv(env, tenant, base, apCfg);
            await engineEnsureSchema(tEnv);
            await tEnv.DB.prepare("DELETE FROM fcm_tokens WHERE token=?").bind(tok).run();
          } catch (e) {}
        }
        return jres({ ok: true });
      }

      // COD & NDR Recovery ROI Stats API
      if (inner === "/api/saas/roi-stats" && request.method === "GET") {
        const tEnvRoi = buildTenantEnv(env, tenant, base, apCfg);
        await engineEnsureSchema(tEnvRoi);
        const [codRow, trkRow, courierRows] = await Promise.all([
          tEnvRoi.DB.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(cod_amount),0) AS tot FROM customers WHERE COALESCE(cod_amount,0)>0").first().catch(() => ({ n: 0, tot: 0 })),
          tEnvRoi.DB.prepare("SELECT COUNT(*) AS n FROM customers WHERE COALESCE(TRIM(tracking_no),'')<>''").first().catch(() => ({ n: 0 })),
          env.MASTER_DB.prepare("SELECT awb, norm_status, notify_status FROM courier_events WHERE tenant_id=? ORDER BY id ASC LIMIT 2000").bind(tenant.id).all().catch(() => ({ results: [] }))
        ]);
        const codCount = Number((codRow && codRow.n) || 0);
        const codTotal = Number((codRow && codRow.tot) || 0);
        const avgOrderVal = codCount > 0 ? Math.max(400, Math.min(5000, Math.round(codTotal / codCount))) : 799;
        const trackedCount = Number((trkRow && trkRow.n) || 0);
        const evs = (courierRows && courierRows.results) || [];
        let ofdAlerts = 0, ndrAlerts = 0, deliveredAlerts = 0;
        const awbStages = new Map();
        for (const e of evs) {
          if (e.norm_status === "out_for_delivery") ofdAlerts++;
          else if (e.norm_status === "ndr") ndrAlerts++;
          else if (e.norm_status === "delivered") deliveredAlerts++;
          if (e.awb) {
            const set = awbStages.get(e.awb) || new Set();
            set.add(e.norm_status);
            awbStages.set(e.awb, set);
          }
        }
        let ndrRescued = 0;
        for (const set of awbStages.values()) {
          if (set.has("ndr") && (set.has("delivered") || set.has("out_for_delivery"))) ndrRescued++;
        }
        // Conservative ROI savings: rescued NDR parcels save avgOrderVal, OFD/COD confirmation alerts reduce RTO by ~₹110-120/parcel
        const savedInr = (ndrRescued * avgOrderVal) + (ofdAlerts * 110) + (codCount * 120);
        return jres({
          cod_confirmed: codCount,
          tracked_parcels: trackedCount,
          ofd_alerts: ofdAlerts,
          ndr_alerts: ndrAlerts,
          ndr_rescued: ndrRescued,
          delivered_alerts: deliveredAlerts,
          avg_order_value: avgOrderVal,
          estimated_saved_inr: savedInr
        });
      }

      // 1-Click Tenant Customer Data CSV Export
      if (inner === "/api/saas/export-csv" && request.method === "GET") {
        const tEnvExp = buildTenantEnv(env, tenant, base, apCfg);
        await engineEnsureSchema(tEnvExp);
        const rows = (await tEnvExp.DB.prepare(
          "SELECT id, pvc_id, name, mobile, tracking_no, ip_status, ip_office, cod_amount, opted_in, created_at FROM customers ORDER BY id DESC LIMIT 10000"
        ).all()).results || [];
        const csvCell = v => {
          const s = String(v == null ? "" : v).replace(/\r?\n/g, " ");
          return /[",]/.test(s) ? ('"' + s.replace(/"/g, '""') + '"') : s;
        };
        const lines = ["ID,Code,Name,Mobile,TrackingNo,CourierStatus,Location,CODAmount,OptedIn,CreatedAt"];
        for (const r of rows) {
          const dt = r.created_at ? new Date(Number(r.created_at) * 1000).toISOString() : "";
          lines.push([r.id, r.pvc_id || "", r.name || "", r.mobile || "", r.tracking_no || "", r.ip_status || "", r.ip_office || "", Number(r.cod_amount || 0), Number(r.opted_in || 0), dt].map(csvCell).join(","));
        }
        const fname = (tenant.slug || "dhanvaflow") + "_customers.csv";
        return new Response("\uFEFF" + lines.join("\r\n"), {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "content-disposition": `attachment; filename="${fname}"`,
            "cache-control": "no-store"
          }
        });
      }

      // Enforce Plan Limits on WhatsApp Numbers & Automation Flows
      if ((inner === "/api/numbers" || inner === "/api/numbers/embedded-signup") && request.method === "POST") {
        const tEnvLim = buildTenantEnv(env, tenant, base, apCfg);
        await engineEnsureSchema(tEnvLim);
        const nRow = await tEnvLim.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_numbers").first();
        if (Number((nRow && nRow.n) || 0) >= limits.max_numbers) {
          return jres({ error: "Plan limit: Max " + limits.max_numbers + " WhatsApp number(s) allowed on your " + (tenant.plan_name || "Starter") + " plan. Upgrade to Business or Autopilot (up to 2 numbers)!" }, 403);
        }
      }
      if (inner === "/api/flows" && request.method === "POST") {
        const tEnvLim = buildTenantEnv(env, tenant, base, apCfg);
        await engineEnsureSchema(tEnvLim);
        const fRow = await tEnvLim.DB.prepare("SELECT COUNT(*) AS n FROM flows").first();
        if (Number((fRow && fRow.n) || 0) >= limits.max_flows) {
          return jres({ error: "Plan limit: Max " + limits.max_flows + " automation flow(s) allowed on your " + (tenant.plan_name || "Starter") + " plan. Upgrade to Business (3 flows) or Autopilot (5 flows)!" }, 403);
        }
      }

      // Rate limit public storefront & unauthenticated form POSTs proxied to Engine
      if (request.method === "POST" && ["/api/shop/order", "/api/shop/upload", "/api/frame-order", "/api/custom-template-order", "/api/shop/cart-save"].includes(inner)) {
        if (!checkRateLimit("shoppub", request, 30)) return rateLimitRes();
      }

      // Proxy all other Engine routes (/api/*, /media/*, /cod-label, /design, /frame, /shop, /sw.js, etc.)
      const tEnv = buildTenantEnv(env, tenant, base, apCfg);
      const fwd = makeForwardedReq(request, innerUrl.toString());
      const engRes = await engineHandleRequest(fwd, tEnv, ctx);
      if (engRes.ok && (inner === "/api/numbers/embedded-signup" || inner === "/api/numbers" || /^\/api\/numbers\/\d+(\/waba)?$/.test(inner)) && request.method !== "GET") {
        const syncRoutes = (async () => {
          try {
            const nums = (await tEnv.DB.prepare("SELECT phone_number_id,waba_id,COALESCE(is_coexistence,0) AS is_coexistence FROM whatsapp_numbers WHERE active=1").all()).results || [];
            await env.MASTER_DB.prepare("DELETE FROM meta_phone_routes WHERE tenant_id=?").bind(tenant.id).run();
            for (const num of nums) {
              await env.MASTER_DB.prepare(
                "INSERT INTO meta_phone_routes(phone_number_id,waba_id,tenant_id,is_coexistence,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(phone_number_id) DO UPDATE SET waba_id=excluded.waba_id,tenant_id=excluded.tenant_id,is_coexistence=excluded.is_coexistence,updated_at=excluded.updated_at"
              ).bind(String(num.phone_number_id), String(num.waba_id || ""), tenant.id, Number(num.is_coexistence || 0), now()).run();
            }
          } catch (e) { console.log("META_ROUTE_SYNC_ERROR " + String((e && e.message) || e)); }
        })();
        if (ctx && ctx.waitUntil) ctx.waitUntil(syncRoutes); else await syncRoutes;
      }
      return engRes;
    } catch (e) {
      return jres({ error: String((e && e.message) || e) }, 500);
    }
  },

  async scheduled(event, env, ctx) {
    await ensureMaster(env);
    const apCfg = await getAutoPayCfg(env);
    const t = now();
    const rows = (await env.MASTER_DB.prepare(
      "SELECT * FROM tenants WHERE status IN ('active','trial') AND (expires_at=0 OR expires_at>=?) ORDER BY id ASC"
    ).bind(t).all()).results || [];
    for (const tenant of rows) {
      try {
        await getTenantBroadcastHealth(env, tenant, true);
        const tEnv = buildTenantEnv(env, tenant, "/bot", apCfg);
        await engineScheduled(event, tEnv, ctx);
      } catch (e) {
        console.log("SAAS_CRON_ERR slug=" + tenant.slug + " " + String((e && e.message) || e));
      }
    }
  },

  async queue(batch, env, ctx) {
    await ensureMaster(env);
    const apCfg = await getAutoPayCfg(env);
    for (const msg of batch.messages || []) {
      const b = (msg && msg.body) || {};
      try {
        const slug = String(b.tenant_slug || "").toLowerCase().trim();
        if (!slug) { msg.ack(); continue; }
        const tenant = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(slug).first();
        if (!tenant || !isTenantActive(tenant)) { msg.ack(); continue; }
        const tEnv = buildTenantEnv(env, tenant, b.base || "/bot", apCfg);
        const tr = await getTrialUsage(env, tenant);
        if (tr.locked) tEnv.__TRIAL_REPLY_LOCKED = true;
        await engineEnsureSchema(tEnv);

        if (b.kind === "webhook_event" && b.payload) {
          await engineProcessWebhook(tEnv, b.payload, ctx);
          if (b.event_key) {
            await tEnv.DB.prepare("UPDATE webhook_events SET status='processed',processed_at=? WHERE event_key=?").bind(now(), b.event_key).run().catch(() => {});
          }
          msg.ack();
          continue;
        }

        if (b.kind === "broadcast_step" && Number(b.broadcast_id) > 0) {
          if (tr.locked) {
            await tEnv.DB.prepare("UPDATE broadcasts SET status='paused' WHERE id=?").bind(Number(b.broadcast_id)).run().catch(() => {});
            msg.ack();
            continue;
          }
          const res = await engineRunBroadcastStep(tEnv, Number(b.broadcast_id), false);
          if (res && res.pending > 0 && res.status === "running" && env.SAAS_QUEUE && typeof env.SAAS_QUEUE.send === "function") {
            const delaySeconds = Math.max(1, Math.min(60, Number(res.gapSec) || 10));
            await env.SAAS_QUEUE.send({
              kind: "broadcast_step",
              tenant_slug: slug,
              base: b.base || "/bot",
              broadcast_id: Number(b.broadcast_id)
            }, { delaySeconds });
          }
          msg.ack();
          continue;
        }

        msg.ack();
      } catch (e) {
        console.log("SAAS_QUEUE_ERR kind=" + String(b.kind || "") + " slug=" + String(b.tenant_slug || "") + " " + String((e && e.message) || e));
        if (b.kind === "webhook_event" && b.event_key) {
          try {
            const tRow = await env.MASTER_DB.prepare("SELECT * FROM tenants WHERE slug=?").bind(String(b.tenant_slug || "")).first();
            if (tRow) {
              const tEnv2 = buildTenantEnv(env, tRow, b.base || "/bot", apCfg);
              await tEnv2.DB.prepare("UPDATE webhook_events SET status='failed',retry_count=retry_count+1,error_message=? WHERE event_key=?").bind(String((e && e.message) || e).slice(0, 300), b.event_key).run().catch(() => {});
            }
          } catch (e2) {}
        }
        msg.retry();
      }
    }
  }
};
