from pathlib import Path

SRC = Path(r"C:\Users\gowri\Documents\pv-frames-ai\worker.js")
DST = Path(r"C:\Users\gowri\Documents\pv-saas-bot\engine.js")

text = SRC.read_text(encoding="utf-8")

replacements = [
    # 1. Per-tenant AUTH_CACHE key
    (
        '  const id = await sha256(token);\n  // Remember a valid login for 30 seconds inside this worker instance, so every API call does not need a database lookup.\n  const hit = AUTH_CACHE.get(id);',
        '  const id = (env && env.__TENANT_SLUG ? String(env.__TENANT_SLUG) + ":" : "") + (await sha256(token));\n  // Remember a valid login for 30 seconds inside this worker instance, so every API call does not need a database lookup.\n  const hit = AUTH_CACHE.get(id);'
    ),
    # 2. Per-tenant AI_TABLE_OK tracking
    (
        'let AI_TABLE_OK = false;\nasync function aiLog(kind, model, usage, units, tag, envArg) {\n  try {\n    const env = envArg || AI_ENV;\n    if (!env || !env.DB) return;\n    if (!AI_TABLE_OK) {\n      await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_usage (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, model TEXT, in_tok INTEGER, out_tok INTEGER, units REAL, tag TEXT, created_at INTEGER)").run();\n      AI_TABLE_OK = true;\n    }',
        'const AI_TABLES_READY = new Set();\nasync function aiLog(kind, model, usage, units, tag, envArg) {\n  try {\n    const env = envArg || AI_ENV;\n    if (!env || !env.DB) return;\n    const tk = String(env.__TENANT_SLUG || "default");\n    if (!AI_TABLES_READY.has(tk)) {\n      await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_usage (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, model TEXT, in_tok INTEGER, out_tok INTEGER, units REAL, tag TEXT, created_at INTEGER)").run();\n      AI_TABLES_READY.add(tk);\n    }'
    ),
    # 3. Respect SaaS public media prefix
    (
        'return json({ key: r2key, url: u.origin + "/media/pub/" + r2key, name, type: mime, size: data.byteLength });',
        'return json({ key: r2key, url: u.origin + String((env && env.__PUBLIC_MEDIA_PREFIX) || "/media/pub/") + r2key, name, type: mime, size: data.byteLength });'
    ),
    # 4. Per-tenant schemaReady Map
    (
        'let schemaReady = null;',
        'const SCHEMA_READY_MAP = new Map();\nfunction ensureSchemaForTenant(env) {\n  const k = String((env && env.__TENANT_SLUG) || "default");\n  let p = SCHEMA_READY_MAP.get(k);\n  if (!p) {\n    p = ensureSchema(env).catch(e => { SCHEMA_READY_MAP.delete(k); throw e; });\n    SCHEMA_READY_MAP.set(k, p);\n  }\n  return p;\n}'
    ),
    # 5. Bypass Priya Visuals retail storefront check inside /bot SaaS
    (
        'function shopIsShopHost(env, hostname) {',
        'function shopIsShopHost(env, hostname) {\n  if (env && env.__SKIP_SHOP_HOST) return false;'
    ),
    # 6. Use ensureSchemaForTenant in handleRequest
    (
        '    if (!schemaReady) schemaReady = ensureSchema(env).catch(e => { schemaReady = null; throw e; });\n    await schemaReady;',
        '    await ensureSchemaForTenant(env);'
    ),
    # 7. Use ensureSchemaForTenant inside scheduled cron
    (
        '        if (!schemaReady) schemaReady = ensureSchema(env).catch(e => { schemaReady = null; throw e; });\n        await schemaReady;',
        '        await ensureSchemaForTenant(env);'
    ),
    # 8. Add universal flow_waits + customer_vars tables in init(env)
    (
        '  const statements = SCHEMA.split(";").map(s => s.trim()).filter(Boolean);\n  await env.DB.batch(statements.map(stmt => env.DB.prepare(stmt)));',
        '  const statements = SCHEMA.split(";").map(s => s.trim()).filter(Boolean);\n  statements.push("CREATE TABLE IF NOT EXISTS flow_waits (conversation_id INTEGER PRIMARY KEY, flow_id INTEGER NOT NULL, node_key TEXT NOT NULL, var_name TEXT, started_at INTEGER NOT NULL)");\n  statements.push("CREATE TABLE IF NOT EXISTS customer_vars (customer_id INTEGER NOT NULL, k TEXT NOT NULL, v TEXT, updated_at INTEGER NOT NULL, PRIMARY KEY(customer_id, k))");\n  await env.DB.batch(statements.map(stmt => env.DB.prepare(stmt)));'
    ),
    # 9. Universal Automation Helpers + walkFlow Universal Nodes + Interpolate
    (
        '    const msgs = buildNodeMessages(current);\n    const nodeStart = Date.now();\n    const msgPromises = [];\n    for (const [type, content] of msgs) {',
        '    if (current.type === "delay") {\n      let dc = {}; try { dc = JSON.parse(current.config || "{}"); } catch {}\n      const sec = Math.max(1, Math.min(10, Number(dc.delay_sec) || 2));\n      await new Promise(r => setTimeout(r, sec * 1000));\n      const nxtD = edges[current.node_key]?.next || edges[current.node_key]?.default;\n      current = nxtD ? map[nxtD] : null;\n      continue;\n    }\n    if (current.type === "set_tag") {\n      let sc = {}; try { sc = JSON.parse(current.config || "{}"); } catch {}\n      await saasApplyTagNode(env, received, sc);\n      const nxtT = edges[current.node_key]?.next || edges[current.node_key]?.default;\n      current = nxtT ? map[nxtT] : null;\n      continue;\n    }\n    if (current.type === "condition") {\n      let cc = {}; try { cc = JSON.parse(current.config || "{}"); } catch {}\n      const passed = await saasEvalCondition(env, received, cc);\n      const brPort = passed ? "yes" : "no";\n      const nxtC = edges[current.node_key]?.[brPort] || edges[current.node_key]?.next;\n      current = nxtC ? map[nxtC] : null;\n      continue;\n    }\n    if (current.type === "webhook_call") {\n      let wc = {}; try { wc = JSON.parse(current.config || "{}"); } catch {}\n      await saasRunWebhookNode(env, received, wc);\n      const nxtW = edges[current.node_key]?.next || edges[current.node_key]?.default;\n      current = nxtW ? map[nxtW] : null;\n      continue;\n    }\n    if (current.type === "ai_reply") {\n      let ac = {}; try { ac = JSON.parse(current.config || "{}"); } catch {}\n      await saasRunAiReplyNode(env, received, ac, sendOpts);\n      const nxtA = edges[current.node_key]?.next || edges[current.node_key]?.default;\n      current = nxtA ? map[nxtA] : null;\n      continue;\n    }\n    if (current.type === "ask_question") {\n      let qc = {}; try { qc = JSON.parse(current.config || "{}"); } catch {}\n      const vars = await saasLoadVars(env, received);\n      const qBody = saasInterpolate(String(qc.body || "Please reply with your details:"), vars);\n      const qBtns = fbButtons(qc.buttons, 3, current.node_key);\n      if (qBtns.length) await sendOutbound(env, convId, "interactive", fbButtonMessage(qBody, qBtns), sendOpts);\n      else await sendOutbound(env, convId, "text", { body: qBody }, sendOpts);\n      await env.DB.prepare("INSERT OR REPLACE INTO flow_waits(conversation_id,flow_id,node_key,var_name,started_at) VALUES(?,?,?,?,?)").bind(convId, current.flow_id || 0, current.node_key, String(qc.var_name || "reply").trim().slice(0, 64), now()).run();\n      break;\n    }\n    const cVars = await saasLoadVars(env, received);\n    const msgs = buildNodeMessages(current).map(([tp, ct]) => [tp, saasInterpolateContent(ct, cVars)]);\n    const nodeStart = Date.now();\n    const msgPromises = [];\n    for (const [type, content] of msgs) {'
    ),
    # 10. Handle active flow_waits + ad_referral trigger in executeTrigger
    (
        '  if (received.replyId && await executeReply(env, received)) return;',
        '  if (received.replyId && await executeReply(env, received)) return;\n  if (!received.conversation.automation_paused && await saasHandleFlowWaitReply(env, received)) return;'
    ),
    # 10 & 11. ad_referral is already built into pv-frames-ai/worker.js
    # 12. Automations UI: Ready Industry Flows button + Wrap pvmControlsHtml for non-frame hiding
    (
        '<button class="secondary" onclick="exportAllFlows()">Export all</button> <button class="secondary" onclick="importFlowsPick()">Import automation</button>',
        '<button type="button" style="background:#14213d;color:#fff" onclick="saasOpenIndustryModal()">&#128218; Ready Industry Flows</button> <button class="secondary" onclick="exportAllFlows()">Export all</button> <button class="secondary" onclick="importFlowsPick()">Import automation</button>'
    ),
    (
        'function pvmControlsHtml(){\n  return \'<div class="panel"',
        'function pvmControlsHtml(){\n  return \'<div id="pvmFrameOnlyControls"><div class="panel"'
    ),
    (
        '<div style="margin-top:10px;display:flex;gap:10px;align-items:center"><button type="button" onclick="pvmCarSave()">Save Carousel Settings</button> <span id="pvmCarMsg" class="muted" style="font-size:12px"></span></div></div>\';\n}',
        '<div style="margin-top:10px;display:flex;gap:10px;align-items:center"><button type="button" onclick="pvmCarSave()">Save Carousel Settings</button> <span id="pvmCarMsg" class="muted" style="font-size:12px"></span></div></div></div>\';\n}'
    ),
    # 13. Flow Builder FB_LABELS + FB_ICONS + Trigger Labels
    (
        "  followup_sequence:'Follow-up Sequence'\n};",
        "  followup_sequence:'Follow-up Sequence',\n  ask_question:'Ask Question',\n  set_tag:'Auto Tag / Status',\n  condition:'Condition (Branch)',\n  ai_reply:'AI Knowledge Reply',\n  webhook_call:'Webhook / Sheet',\n  delay:'Wait / Delay'\n};"
    ),
    (
        "  followup_sequence:'⏰'\n};",
        "  followup_sequence:'⏰',\n  ask_question:'📝',\n  set_tag:'🏷️',\n  condition:'🔀',\n  ai_reply:'🧠',\n  webhook_call:'🔌',\n  delay:'⏱️'\n};"
    ),
    # 14. FB_TRIGGER_LABELS.ad_referral is already in worker.js
    # 14. Flow Builder Palette Groups
    (
        "      ['Customer',['receive_images','receive_address','talk_to_agent']],\n      ['Templates',['template_message']],",
        "      ['Customer & Capture',['ask_question','receive_images','receive_address','talk_to_agent']],\n      ['Logic & CRM',['set_tag','condition','delay','ai_reply','webhook_call']],\n      ['Templates',['template_message']],"
    ),
    # 15. fbNodePorts for condition node (yes/no)
    (
        "      if(ttl(bt))out.push({port:(bt&&bt.id)?String(bt.id):'btn_'+(i+1),label:ttl(bt)});\n    });\n  }else if(t==='interactive_list'){",
        "      if(ttl(bt))out.push({port:(bt&&bt.id)?String(bt.id):'btn_'+(i+1),label:ttl(bt)});\n    });\n  }else if(t==='condition'){\n    out.push({port:'yes',label:'Yes / True'});\n    out.push({port:'no',label:'No / False'});\n  }else if(t==='interactive_list'){"
    ),
    # 16. Node modal fields & save for the 6 new universal nodes
    (
        "    if(t==='receive_address'){",
        "    if(t==='ask_question'){\n      h+='<label>Save Reply Into Variable Name (use {{var}} later)</label><input id=\"nodeVarName\" value=\"'+escAttr(d.var_name||'name')+'\" placeholder=\"name, event_date, checkin, guests, city, slot, budget\">';\n      h+='<label>Optional Quick Reply Buttons (up to 3)</label>'+fbBtnRows(d.buttons,'fbBtn','btn',3,'+ Add option');\n    }\n    if(t==='set_tag'){\n      h+='<label>Apply Customer Label / Tag</label><input id=\"nodeTagLabel\" value=\"'+escAttr(d.label||'')+'\" placeholder=\"Eg: Hot Lead / Wedding Lead / Room Inquiry\">';\n      h+='<label>Update Order/Lead Status (optional)</label><select id=\"nodeTagStatus\"><option value=\"\">-- Keep unchanged --</option>'+ORDER_STATUSES.map(function(s){return '<option value=\"'+escAttr(s)+'\"'+(d.order_status===s?' selected':'')+'>'+esc(s)+'</option>'}).join('')+'</select>';\n    }\n    if(t==='condition'){\n      h+='<label>Condition Rule</label><select id=\"nodeCondKind\"><option value=\"hours\"'+(d.cond_kind==='hours'?' selected':'')+'>Business Hours (IST)</option><option value=\"var_not_empty\"'+(d.cond_kind==='var_not_empty'?' selected':'')+'>Customer Variable Exists</option><option value=\"var_contains\"'+(d.cond_kind==='var_contains'?' selected':'')+'>Customer Variable Contains</option><option value=\"has_label\"'+(d.cond_kind==='has_label'?' selected':'')+'>Customer Has Tag/Label</option></select>';\n      h+='<label>Variable / Tag Name (or Hours Start e.g. 9)</label><input id=\"nodeCondKey\" value=\"'+escAttr(d.cond_key||'9')+'\" placeholder=\"Eg: budget / 9\">';\n      h+='<label>Match Value (or Hours End e.g. 19)</label><input id=\"nodeCondVal\" value=\"'+escAttr(d.cond_val||'19')+'\" placeholder=\"Eg: 19 / VIP\">';\n    }\n    if(t==='ai_reply'){\n      h+='<label>Business Knowledge / FAQ / Package Info for AI</label><textarea id=\"nodeAiKb\" rows=\"4\" placeholder=\"Paste timings, prices, FAQ, rules...\">'+esc(d.kb||'')+'</textarea>';\n      h+='<div class=\"muted\" style=\"font-size:12px;margin-bottom:8px\">Uses your configured OpenAI key in Settings. If key is empty, sends the Message Body above as fallback.</div>';\n    }\n    if(t==='webhook_call'){\n      h+='<label>Webhook URL (Google Sheets Apps Script / Pabbly / Zapier / CRM)</label><input id=\"nodeWebhookUrl\" value=\"'+escAttr(d.url||'')+'\" placeholder=\"https://script.google.com/macros/s/.../exec\">';\n      h+='<div class=\"muted\" style=\"font-size:12px;margin-bottom:8px\">Sends JSON POST with customer name, mobile, and all saved {{variables}}.</div>';\n    }\n    if(t==='delay'){\n      h+='<label>Wait Seconds (1 to 10)</label><input id=\"nodeDelaySec\" type=\"number\" min=\"1\" max=\"10\" value=\"'+Number(d.delay_sec||2)+'\">';\n    }\n    if(t==='receive_address'){"
    ),
    (
        "    if(q('#nodeItemName'))d.item_name=q('#nodeItemName').value;",
        "    if(q('#nodeItemName'))d.item_name=q('#nodeItemName').value;\n    if(q('#nodeVarName'))d.var_name=q('#nodeVarName').value;\n    if(q('#nodeTagLabel'))d.label=q('#nodeTagLabel').value;\n    if(q('#nodeTagStatus'))d.order_status=q('#nodeTagStatus').value;\n    if(q('#nodeCondKind'))d.cond_kind=q('#nodeCondKind').value;\n    if(q('#nodeCondKey'))d.cond_key=q('#nodeCondKey').value;\n    if(q('#nodeCondVal'))d.cond_val=q('#nodeCondVal').value;\n    if(q('#nodeAiKb'))d.kb=q('#nodeAiKb').value;\n    if(q('#nodeWebhookUrl'))d.url=q('#nodeWebhookUrl').value;\n    if(q('#nodeDelaySec'))d.delay_sec=q('#nodeDelaySec').value;"
    ),
    (
        "    }else if(t==='receive_address'){",
        "    }else if(t==='ask_question'){\n      cfg.body=body;\n      cfg.var_name=String(d.var_name||'name').replace(/[^a-zA-Z0-9_]/g,'').slice(0,40)||'name';\n      var qbs=d.buttons.filter(function(b){return (b.title||'').trim()}).slice(0,3);\n      if(qbs.length)cfg.buttons=qbs.map(function(b){return {title:b.title.trim()}});\n    }else if(t==='set_tag'){\n      cfg.label=(d.label||'').trim();\n      cfg.order_status=(d.order_status||'').trim();\n    }else if(t==='condition'){\n      cfg.cond_kind=d.cond_kind||'hours';\n      cfg.cond_key=(d.cond_key||'9').trim();\n      cfg.cond_val=(d.cond_val||'19').trim();\n    }else if(t==='ai_reply'){\n      cfg.body=body;\n      cfg.kb=(d.kb||'').trim();\n    }else if(t==='webhook_call'){\n      cfg.url=(d.url||'').trim();\n    }else if(t==='delay'){\n      cfg.delay_sec=Math.max(1,Math.min(10,Number(d.delay_sec)||2));\n    }else if(t==='receive_address'){"
    ),
    # 17. Avoid showing Message Body field on pure non-text logic/webhook/delay/tag nodes
    (
        "}else if(t!=='template_message'){",
        "}else if(t!=='template_message'&&t!=='set_tag'&&t!=='condition'&&t!=='webhook_call'&&t!=='delay'){"
    ),
    # 18. Trigger modal ad_referral option & toggleKw already in worker.js
    # 19. Trial 100 Unique Customers Reply Lock: block outbound sends + pause typing & bot auto-replies while still saving inbound messages
    (
        'async function sendOutbound(env, conversationId, type, content, options = {}) {\n  const tStart = Date.now();',
        'async function sendOutbound(env, conversationId, type, content, options = {}) {\n  if (env && env.__TRIAL_REPLY_LOCKED) throw new Error("100 Unique Customers trial limit reached. Upgrade to reply.");\n  const tStart = Date.now();'
    ),
    (
        'const typingP = ["reaction", "unsupported", "system"].includes(message.type) ? Promise.resolve() : sendTypingIndicator(env, phoneId, message.id);',
        'const typingP = ((env && env.__TRIAL_REPLY_LOCKED) || ["reaction", "unsupported", "system"].includes(message.type)) ? Promise.resolve() : sendTypingIndicator(env, phoneId, message.id);'
    ),
    (
        '        const pushP = pushNotifyInbound(env, phoneId, received);\n        try {\n          try {',
        '        const pushP = pushNotifyInbound(env, phoneId, received);\n        try {\n          if (!(env && env.__TRIAL_REPLY_LOCKED)) {\n          try {'
    ),
    (
        '              if (message.type === "image") { const dp = directPhotoNote(env, received); if (ctx && ctx.waitUntil) ctx.waitUntil(dp); else await dp; }\n            }\n          }\n        } finally {\n          await Promise.all([pushP, mediaP]);\n        }',
        '              if (message.type === "image") { const dp = directPhotoNote(env, received); if (ctx && ctx.waitUntil) ctx.waitUntil(dp); else await dp; }\n            }\n          }\n          }\n        } finally {\n          await Promise.all([pushP, mediaP]);\n        }'
    ),
    # 20. SaaS DhanvaFlow Branding + /bot/ scope for Web Push, Service Worker, Manifest & FCM deep links
    (
        'notification: { title: String(payload.title || "PV Frames"), body: String(payload.body || "New message") },',
        'notification: { title: String(payload.title || "DhanvaFlow"), body: String(payload.body || "New message") },'
    ),
    (
        'data: { chat: String(payload.chat || 0), conversation_id: String(payload.chat || 0), url: payload.chat ? "/?chat=" + payload.chat : "/", open: payload.chat ? "chat" : "inbox" },',
        'data: { chat: String(payload.chat || 0), conversation_id: String(payload.chat || 0), url: payload.chat ? "/bot/?chat=" + payload.chat : "/bot/", open: payload.chat ? "chat" : "inbox" },'
    ),
    (
        'webpush: payload.chat ? { fcm_options: { link: "/?chat=" + payload.chat } } : undefined',
        'webpush: payload.chat ? { fcm_options: { link: "/bot/?chat=" + payload.chat } } : undefined'
    ),
    (
        "    self.registration.showNotification(d.title||'PV Frames',{",
        "    self.registration.showNotification(d.title||'DhanvaFlow',{"
    ),
    (
        "      icon:'/icon-192.png',\n      badge:'/icon-192.png',",
        "      icon:'/bot/icon-192.png',\n      badge:'/bot/icon-192.png',"
    ),
    (
        "    var url=chat?'/?chat='+chat:'/?open=inbox';",
        "    var url=chat?'/bot/?chat='+chat:'/bot/?open=inbox';"
    ),
    (
        'const PUSH_MANIFEST = {\n  id: "/",\n  name: "PV Frames",\n  short_name: "PV Frames",\n  description: "PV Frames WhatsApp Live Inbox",\n  start_url: "/?open=inbox",\n  scope: "/",\n  display: "standalone",\n  background_color: "#D4A017",\n  theme_color: "#D4A017",\n  icons: [\n    { src: "/icon-192.png?v=2", sizes: "192x192", type: "image/png", purpose: "any maskable" },\n    { src: "/icon-512.png?v=2", sizes: "512x512", type: "image/png", purpose: "any maskable" }\n  ]\n};',
        'const PUSH_MANIFEST = {\n  id: "/bot/",\n  name: "DhanvaFlow",\n  short_name: "DhanvaFlow",\n  description: "DhanvaFlow — Official WhatsApp Automation & CRM",\n  start_url: "/bot/?open=inbox",\n  scope: "/bot/",\n  display: "standalone",\n  background_color: "#090E1A",\n  theme_color: "#D97706",\n  icons: [\n    { src: "/bot/icon-192.png?v=2", sizes: "192x192", type: "image/png", purpose: "any maskable" },\n    { src: "/bot/icon-512.png?v=2", sizes: "512x512", type: "image/png", purpose: "any maskable" }\n  ]\n};'
    ),
    (
        '  if (path === "/sw.js") return new Response(PUSH_SW, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache", "service-worker-allowed": "/" } });',
        '  if (path === "/sw.js") return new Response(PUSH_SW, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache", "service-worker-allowed": "/bot/" } });'
    ),
    (
        'const r = await pushNotifyAll(env, { title: "PV Frames", body: "Notifications are working", tag: "pv-test" });',
        'const r = await pushNotifyAll(env, { title: "DhanvaFlow", body: "Notifications are working", tag: "pv-test" });'
    ),
    (
        "  try{return await navigator.serviceWorker.register('/sw.js')}catch(e){return null}",
        "  try{return await navigator.serviceWorker.register('/bot/sw.js',{scope:'/bot/'})}catch(e){return null}"
    ),
    (
        "  if(/PVFramesApp/.test(navigator.userAgent)){\n    txt='Notifications ON (auto, via app)';",
        "  if(/PVFramesApp|DhanvaFlowApp/.test(navigator.userAgent)){\n    txt='Notifications ON (auto, via app)';"
    ),
    (
        "  if(/PVFramesApp/.test(navigator.userAgent)){\n    try{await api('/push/test'",
        "  if(/PVFramesApp|DhanvaFlowApp/.test(navigator.userAgent)){\n    try{await api('/push/test'"
    ),
]

for idx, (old, new) in enumerate(replacements, 1):
    count = text.count(old)
    if count != 1:
        raise RuntimeError(f"Replacement #{idx} expected count=1, got {count} for: {old[:60]!r}")
    text = text.replace(old, new)

# Remove duplicate noop replacement check safety: add helper block + industry pack modal JS + exports
helper_js = """
// ===== Universal All-Industry Automation Helpers (SaaS Engine) =====
async function saasLoadVars(env, received) {
  const vars = {};
  try {
    const cust = received && received.customer;
    const cid = (cust && cust.id) || (received && received.conversation && received.conversation.customer_id);
    if (cust && cust.name) vars.name = String(cust.name);
    if (cust && cust.mobile) vars.mobile = String(cust.mobile);
    if (cid && env && env.DB) {
      const rows = (await env.DB.prepare("SELECT k, v FROM customer_vars WHERE customer_id=?").bind(cid).all()).results || [];
      for (const r of rows) if (r && r.k) vars[r.k] = String(r.v || "");
    }
  } catch (e) {}
  return vars;
}
function saasInterpolate(str, vars) {
  return String(str || "").replace(/\\{\\{([a-zA-Z0-9_]+)\\}\\}/g, (_, k) => (vars && vars[k] !== undefined && vars[k] !== "" ? String(vars[k]) : ""));
}
function saasInterpolateContent(ct, vars) {
  if (!ct || typeof ct !== "object") return ct;
  const copy = JSON.parse(JSON.stringify(ct));
  if (typeof copy.body === "string") copy.body = saasInterpolate(copy.body, vars);
  if (typeof copy.caption === "string") copy.caption = saasInterpolate(copy.caption, vars);
  if (copy.body && typeof copy.body.text === "string") copy.body.text = saasInterpolate(copy.body.text, vars);
  return copy;
}
async function saasApplyTagNode(env, received, sc) {
  try {
    const convId = received.conversation && received.conversation.id;
    const custId = (received.customer && received.customer.id) || (received.conversation && received.conversation.customer_id);
    const lbl = String((sc && sc.label) || "").trim().slice(0, 30);
    if (lbl && custId) {
      await env.DB.prepare("INSERT OR IGNORE INTO labels(name,color,created_at) VALUES(?,?,?)").bind(lbl, "#2563eb", now()).run();
      const l = await env.DB.prepare("SELECT id FROM labels WHERE name=?").bind(lbl).first();
      if (l && l.id) await env.DB.prepare("INSERT OR IGNORE INTO customer_labels(customer_id,label_id) VALUES(?,?)").bind(custId, l.id).run();
    }
    const st = String((sc && sc.order_status) || "").trim();
    if (st && ORDER_STATUSES.includes(st) && convId) {
      await env.DB.prepare("UPDATE conversations SET order_status=?,updated_at=? WHERE id=?").bind(st, now(), convId).run();
    }
  } catch (e) { console.log("SAAS_TAG_ERR " + String((e && e.message) || e)); }
}
async function saasEvalCondition(env, received, cc) {
  const kind = String((cc && cc.cond_kind) || "hours");
  if (kind === "hours") {
    const h = new Date(Date.now() + 19800000).getUTCHours();
    const s = Number(cc.cond_key); const e = Number(cc.cond_val);
    const sh = Number.isFinite(s) ? s : 9; const eh = Number.isFinite(e) ? e : 19;
    return sh <= eh ? (h >= sh && h < eh) : (h >= sh || h < eh);
  }
  const vars = await saasLoadVars(env, received);
  const k = String((cc && cc.cond_key) || "").trim();
  const val = String((cc && cc.cond_val) || "").trim().toLowerCase();
  if (kind === "var_not_empty") return !!(vars[k] && String(vars[k]).trim());
  if (kind === "var_contains") return String(vars[k] || "").toLowerCase().indexOf(val) >= 0;
  if (kind === "has_label") {
    const cid = (received.customer && received.customer.id) || (received.conversation && received.conversation.customer_id);
    if (!cid || !k) return false;
    const row = await env.DB.prepare("SELECT 1 AS x FROM customer_labels cl JOIN labels l ON l.id=cl.label_id WHERE cl.customer_id=? AND LOWER(l.name)=?").bind(cid, k.toLowerCase()).first();
    return !!row;
  }
  return false;
}
async function saasRunWebhookNode(env, received, wc) {
  const url = String((wc && wc.url) || "").trim();
  if (!/^https:\\/\\//i.test(url)) return;
  try {
    const vars = await saasLoadVars(env, received);
    const payload = {
      tenant: String((env && env.__TENANT_SLUG) || ""),
      customer_id: (received.customer && received.customer.id) || 0,
      name: (received.customer && received.customer.name) || vars.name || "",
      mobile: (received.customer && received.customer.mobile) || (received.customer && received.customer.wa_id) || "",
      vars,
      message_text: String((received && received.text) || ""),
      timestamp: now()
    };
    await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
  } catch (e) { console.log("SAAS_WEBHOOK_NODE_ERR " + String((e && e.message) || e)); }
}
async function saasRunAiReplyNode(env, received, ac, sendOpts) {
  const vars = await saasLoadVars(env, received);
  const fallback = saasInterpolate(String((ac && ac.body) || ""), vars);
  const key = await agentKey(env);
  if (!key) {
    if (fallback) await sendOutbound(env, received.conversation.id, "text", { body: fallback }, sendOpts);
    return;
  }
  try {
    const sys = "You are a helpful WhatsApp business assistant. Answer concisely and politely in the customer's language (Tamil/Tanglish/English). Business details & FAQ:\\n" + String((ac && ac.kb) || "") + "\\nKnown customer details: " + JSON.stringify(vars);
    const userMsg = String((received && received.text) || "Hi");
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { authorization: "Bearer " + key, "content-type": "application/json" },
      body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "system", content: sys }, { role: "user", content: userMsg }], max_tokens: 300 })
    });
    const d = await r.json().catch(() => ({}));
    const reply = String((d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "").trim();
    if (reply) { await sendOutbound(env, received.conversation.id, "text", { body: reply }, sendOpts); return; }
  } catch (e) { console.log("SAAS_AI_REPLY_ERR " + String((e && e.message) || e)); }
  if (fallback) await sendOutbound(env, received.conversation.id, "text", { body: fallback }, sendOpts);
}
async function saasHandleFlowWaitReply(env, received) {
  const convId = received && received.conversation && received.conversation.id;
  if (!convId || !received.text) return false;
  const w = await env.DB.prepare("SELECT * FROM flow_waits WHERE conversation_id=?").bind(convId).first();
  if (!w) return false;
  await env.DB.prepare("DELETE FROM flow_waits WHERE conversation_id=?").bind(convId).run();
  const custId = (received.customer && received.customer.id) || received.conversation.customer_id;
  const ans = String(received.text || "").trim().slice(0, 500);
  const k = String(w.var_name || "reply").replace(/[^a-zA-Z0-9_]/g, "") || "reply";
  if (custId && ans) {
    await env.DB.prepare("INSERT INTO customer_vars(customer_id,k,v,updated_at) VALUES(?,?,?,?) ON CONFLICT(customer_id,k) DO UPDATE SET v=excluded.v,updated_at=excluded.updated_at")
      .bind(custId, k, ans, now()).run();
    if (k === "name") await env.DB.prepare("UPDATE customers SET name=?,updated_at=? WHERE id=?").bind(ans.slice(0, 80), now(), custId).run();
  }
  const g = await loadFlowGraph(env, w.flow_id);
  const target = g.edges[w.node_key]?.next || g.edges[w.node_key]?.default;
  if (target && g.map[target]) {
    await walkFlow(env, received, g.map, g.edges, g.map[target]);
  }
  return true;
}
async function installIndustryPack(env, phoneNumberId, pack) {
  if (!pack || !pack.flow) throw new Error("Invalid pack");
  const fl = pack.flow;
  let pid = phoneNumberId ? String(phoneNumberId) : "";
  if (!pid) {
    const n = await env.DB.prepare("SELECT phone_number_id FROM whatsapp_numbers WHERE active=1 ORDER BY id LIMIT 1").first();
    pid = (n && n.phone_number_id) || "both";
  }
  const t = now();
  const res = await env.DB.prepare("INSERT INTO flows(name,description,status,phone_number_id,created_at,updated_at) VALUES(?,?,?,?,?,?)")
    .bind(fl.name, fl.description || "", "active", pid === "both" ? null : pid, t, t).run();
  const fid = Number(res && res.meta && res.meta.last_row_id);
  const st = [];
  for (const n of fl.nodes || []) {
    st.push(env.DB.prepare("INSERT OR REPLACE INTO flow_nodes(flow_id,node_key,type,title,config,x,y,delay_seconds) VALUES(?,?,?,?,?,?,?,?)")
      .bind(fid, n.node_key, n.type, n.title || n.type, JSON.stringify(n.config || {}), n.x || 300, n.y || 100, Number(n.delay_seconds || 0)));
  }
  for (const c of fl.connections || []) {
    st.push(env.DB.prepare("INSERT OR IGNORE INTO flow_connections(flow_id,from_node,from_port,to_node) VALUES(?,?,?,?)")
      .bind(fid, c.from_node, c.from_port || "next", c.to_node));
  }
  const tr = fl.trigger || { type: "keyword", keyword: "hi", match_mode: "contains", priority: 3 };
  st.push(env.DB.prepare("INSERT INTO triggers(flow_id,type,phone_scope,match_mode,keyword,priority) VALUES(?,?,?,?,?,?)")
    .bind(fid, tr.type, pid === "both" ? "both" : pid, tr.match_mode || null, tr.keyword || null, tr.priority || 3));
  if (st.length) await env.DB.batch(st);
  return fid;
}
"""

# Add frontend modal saasOpenIndustryModal inside APP right before boot();
industry_ui_js = """
async function saasOpenIndustryModal(){
  var old=document.getElementById('saasIndModal');if(old)old.remove();
  var bg=document.createElement('div');
  bg.id='saasIndModal';
  bg.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:14px;z-index:99999;overflow:auto';
  bg.innerHTML='<div style="background:#fff;border-radius:14px;padding:20px;max-width:820px;width:100%;max-height:90vh;overflow:auto;color:#0f172a;box-shadow:0 20px 45px rgba(0,0,0,.25)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0">&#128218; Ready Industry Automation Templates (1-Click Install)</h3><button type="button" id="saasIndClose" style="background:#f1f5f9;color:#334155">Close</button></div><div id="saasIndBody"><p class="muted">Loading industry templates...</p></div></div>';
  document.body.appendChild(bg);
  var cl=document.getElementById('saasIndClose');if(cl)cl.onclick=function(){bg.remove()};
  try{
    var packs=await api('/saas/industry-packs');
    $('#saasIndBody').innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">'+
      packs.map(function(p){
        return '<div style="border:1px solid #cbd5e1;border-radius:12px;padding:12px;background:#f8fafc;display:flex;flex-direction:column;justify-content:space-between">'+
          '<div><div style="font-size:20px">'+esc(p.icon)+' <b>'+esc(p.name)+'</b></div>'+
          '<div class="muted" style="font-size:12px;margin:6px 0">'+esc(p.tagline)+'</div></div>'+
          '<button type="button" data-pack="'+escAttr(p.id)+'" onclick="saasInstallPack(this.dataset.pack,this)" style="margin-top:8px;width:100%">+ Install Flow</button>'+
        '</div>';
      }).join('')+'</div>';
  }catch(e){$('#saasIndBody').innerHTML='<p class="error">'+esc(e.message||'Failed to load')+'</p>'}
}
async function saasInstallPack(id,btn){
  if(btn){btn.disabled=true;btn.textContent='Installing...'}
  try{
    var r=await api('/saas/install-pack',{method:'POST',body:JSON.stringify({pack_id:id,phone_number_id:window.FLOW_NUM||''})});
    var m=document.getElementById('saasIndModal');if(m)m.remove();
    await editFlow(String(r.flow_id));
  }catch(e){fail(e);if(btn){btn.disabled=false;btn.textContent='+ Install Flow'}}
}
"""
text = text.replace("boot();", industry_ui_js + "\nboot();", 1)

# Insert helper_js cleanly right before `export default {` and replace export block
marker = "\nexport default {\n"
pos = text.rfind(marker)
if pos < 0:
    raise RuntimeError("Could not find export default block at end of worker.js")

text = text[:pos] + helper_js + """
async function runScheduledForTenant(event, env, ctx) {
  AI_ENV = env;
  await runTrkQueue(env, 15000).catch(e => console.log("TRKQ_CRON_ERROR " + String((e && e.message) || e)));
  await runCapiQueue(env, 15000).catch(e => console.log("CAPI_CRON_ERROR " + String((e && e.message) || e)));
  const slowTick = (new Date(Number(event && event.scheduledTime) || Date.now()).getUTCMinutes() % 5) === 0;
  if (!slowTick) return;
  try {
    await ensureSchemaForTenant(env);
    await runDueFollowups(env);
    try { await runRateRetries(env); } catch (e) { console.log("RATE_RETRY_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runAddrNudges(env); } catch (e) { console.log("ADDR_NUDGE_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runPvmPhotoNudges(env); } catch (e) { console.log("PVM_PHOTO_NUDGE_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runScheduledSends(env, ctx); } catch (e) { console.log("SCHED_SEND_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runPvmStartNudges(env); } catch (e) { console.log("PVM_START_NUDGE_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runConversionNudges(env); } catch (e) { console.log("CONV_NUDGE_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runCodConfirmNudges(env); } catch (e) { console.log("COD_CONFIRM_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runSocialFollowups(env); } catch (e) { console.log("SOCIAL_FOLLOWUP_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runAddrChase(env); } catch (e) { console.log("ADDR_CHASE_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runPostVoiceDue(env); } catch (e) { console.log("POST_VOICE_DUE_ERROR " + String((e && e.message) || e)); }
    try { await runEditReminders(env); } catch (e) { console.log("EDIT_REMIND_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runImgWaitReminders(env); } catch (e) { console.log("IMG_REMIND_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runAiImgAutoDelete(env); } catch (e) { console.log("AIIMG_AUTODEL_CRON_ERROR " + String((e && e.message) || e)); }
    try { await runChatMediaCleanup(env); } catch (e) { console.log("CHAT_MEDIA_CLEANUP_CRON_ERROR " + String((e && e.message) || e)); }
    if ((new Date(Number(event && event.scheduledTime) || Date.now()).getUTCMinutes() % 30) === 0) {
      try { await ipAutoCronSync(env); } catch (e) { console.log("IP_AUTO_CRON_ERROR " + String((e && e.message) || e)); }
    }
  } catch (e) {
    console.log("TENANT_CRON_ERROR " + String((e && e.message) || e));
  }
}

export {
  handleRequest as engineHandleRequest,
  runScheduledForTenant as engineScheduled,
  ensureSchemaForTenant as engineEnsureSchema,
  installIndustryPack,
  pushStatic,
  pushNotifyAll,
  INTERNAL_REQS,
  passwordHash,
  passwordVerify,
  sha256,
  now,
  APP,
  COD_HTML,
  FRAME_HTML,
  DESIGN_HTML,
  PRIVACY_HTML
};
"""

DST.write_text(text, encoding="utf-8")
print(f"Generated {DST} ({len(text)} chars)")
