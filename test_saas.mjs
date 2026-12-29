import fs from "fs";
import path from "path";
import assert from "assert";
import { execSync } from "child_process";
import crypto from "crypto";
import { renderLoginHtml, renderLegalHtml, renderLockedHtml, renderMasterHtml, injectClientHtml } from "./master-ui.js";
import { COURIER_PARTNERS, buildCarrierTrackUrl, normalizeCourierStatus, parseCourierWebhookPayload, buildCourierAlertText } from "./courier-hub.js";
import { encryptSecret, decryptSecret } from "./crypto-utils.js";
import { APP, installIndustryPack, pushNotifyAll, shopWelcomeCfg, pvmAutoReplyCfg, pvmCodReply, pvmPriceReply, pvmFaqQuickReply, engineTriggerStoreAction } from "./engine.js";
import { INDUSTRY_PACKS, publicIndustrySummary } from "./industry-packs.js";
import { INDUSTRY_SITE_PRESETS, WEBSITE_THEMES, COMMUNITY_FREE_THEMES, extractGdriveFileId, extractGdriveFolderId, toGdriveImgUrls, toVideoEmbed, renderClientSiteHtml, resolveTenantSite } from "./client-site.js";
import workerDefault, { InboxHub, hmacSha256Base64, parseGdriveLinksText, parseVideoLinksText, normalizeStoreCfg, parseStoreWebhookPayload } from "./index.js";

function checkHtmlScripts(label, htmlStr) {
  const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let m, idx = 0;
  while ((m = re.exec(htmlStr)) !== null) {
    const code = m[1].trim();
    if (!code) continue;
    idx++;
    const tmp = path.join("C:/Users/gowri/AppData/Local/Temp", `saas_${label}_${idx}.js`);
    fs.writeFileSync(tmp, code, "utf8");
    execSync(`node --check "${tmp}"`, { stdio: "pipe" });
  }
  return idx;
}

// 1. Check 10 industry packs & zero competitor mentions
assert.strictEqual(INDUSTRY_PACKS.length, 10);
assert(INDUSTRY_PACKS.some(p => p.id === "wedding"));
assert(INDUSTRY_PACKS.some(p => p.id === "hotel"));
assert(INDUSTRY_PACKS.some(p => p.id === "coaching"));
for (const fname of ["industry-packs.js", "master-ui.js", "index.js"]) {
  const txt = fs.readFileSync(fname, "utf8").toLowerCase();
  for (const comp of ["wati", "interakt", "ownchat", "botbee", "getgabs", "aisensy"]) {
    assert(!txt.includes(comp), `Competitor name "${comp}" found in ${fname}!`);
  }
}

const dummyTenant = {
  id: 1,
  slug: "royallens",
  business_name: "Royal Lens Studio",
  plan_name: "Autopilot",
  monthly_fee: 3499,
  expires_at: Math.floor(Date.now() / 1000) + 864000,
  razorpay_sub_id: "",
  meta_verify_token: "pvbot_royallens",
  allowed_packs: JSON.stringify(["wedding"]),
  enabled_tabs: JSON.stringify({ dashboard: true, inbox: true, gallery: false, appsale: false, agent: true })
};
const dummyUser = { id: 2, email: "royal@studio.com", name: "Royal Lens" };
const sum = publicIndustrySummary();

// 2. Check all rendered HTML views & scripts
assert.strictEqual(sum[0].id, "ecommerce");
const landingHtml = renderLoginHtml("/bot", false, sum, true, true);
assert(landingHtml.includes("Starter") && landingHtml.includes("Business") && landingHtml.includes("Autopilot"));
assert(!landingHtml.includes("Royal Lens Studio"));
assert(!landingHtml.includes("Wedding Gold Frame"));
assert(!landingHtml.includes('id="indTabs"'));
assert(landingHtml.includes("-- Select Your Industry * --"));
assert(landingHtml.includes("tr-form-grid"));
assert(landingHtml.includes("pickHeroInd"));
assert(landingHtml.includes('id="sumIndAdv"'));
assert(landingHtml.includes('setBillingCycle'));
assert(landingHtml.includes('10% OFF'));
assert(landingHtml.includes('Start 7-Day Trial'));
assert(landingHtml.includes('/api/public/trial/start'));
assert(landingHtml.includes('/api/public/trial/verify'));
assert(landingHtml.includes("1 Computer Browser + 1 Mobile"));
assert(landingHtml.includes("3 Team Inbox Seats"));
assert(landingHtml.includes("5 Team Inbox Seats"));
assert(landingHtml.includes("Meta WhatsApp Catalogue"));
assert(landingHtml.includes("For E-Commerce"));
assert(!landingHtml.includes("Social Inbox"));
assert(!landingHtml.includes("No Website"));
assert(!landingHtml.includes("Up to <b>5</b> WhatsApp Numbers"));
assert(!landingHtml.includes("200/mo"));
const freeTrialHtml = renderLoginHtml("/bot", false, sum, false, false);
assert(freeTrialHtml.includes("Book Free 7-Day Trial"));
assert(!freeTrialHtml.includes("AutoPay gateway keys are not configured"));
assert(checkHtmlScripts("setup", renderLoginHtml("/bot", true, sum, false, true)) >= 1);
assert(checkHtmlScripts("landing", landingHtml) >= 1);
assert(checkHtmlScripts("locked", renderLockedHtml("/bot", dummyTenant, dummyUser, true)) >= 1);
  const masterHtml = renderMasterHtml("/bot", { id: 1, email: "master@pv.in" }, sum);
  assert(masterHtml.includes('id="cmAllowedPacks"'));
  assert(masterHtml.includes('id="cmIndustry"'));
  assert(masterHtml.includes('id="cmCustomDom"'));
  assert(masterHtml.includes('id="cmExtraSeats"'));
  assert(masterHtml.includes('clearSessions'));
  assert(masterHtml.includes('toggleAutoPayGate'));
  assert(masterHtml.includes('toggleBroadcast'));
  assert(masterHtml.includes('uploadMasterApk'));
  assert(checkHtmlScripts("master", masterHtml) >= 1);

  const clientHtml = injectClientHtml(APP, "/bot", dummyTenant, dummyUser, true, { isTrial: true, count: 100, limit: 100, locked: true }, true);
  assert(clientHtml.includes("200/mo"));
  assert(clientHtml.includes('nav button[data-page="gallery"]{display:none!important}'));
  assert(clientHtml.includes('#pvmFrameOnlyControls{display:none!important}'));
  assert(!clientHtml.includes('button[onclick*="saasOpenIndustryModal"]{display:none!important}'));
  assert(clientHtml.includes("saasOpenIndustryModal"));
  assert(clientHtml.includes("saasOpenSiteModal"));
  assert(clientHtml.includes("/s/royallens"));
  assert(clientHtml.includes("saasChangePass"));
  assert(clientHtml.includes("saasTrialLockBar"));
  assert(clientHtml.includes("saasInstallAndroid"));
  assert(checkHtmlScripts("client", clientHtml) >= 2);

  // 3. Verify all 10 Industry Client Websites render cleanly & never leak Priya Visuals
  for (const ind of Object.keys(INDUSTRY_SITE_PRESETS)) {
    const t = Object.assign({}, dummyTenant, { industry: ind, allowed_packs: JSON.stringify([ind]), slug: "test-" + ind, business_name: "Demo " + ind.toUpperCase() });
    const siteInfo = resolveTenantSite(t);
    assert.strictEqual(siteInfo.industry, ind);
    const siteHtml = renderClientSiteHtml("/bot", t);
    assert(siteHtml.includes("Demo " + ind.toUpperCase()));
    assert(siteHtml.includes("/bot/s/test-" + ind + "/lead"));
    assert(!siteHtml.includes("Priya Visuals"));
    assert(checkHtmlScripts("site_" + ind, siteHtml) >= 1);
  }
  const cdHtml = renderClientSiteHtml("", Object.assign({}, dummyTenant, { industry: "wedding", business_name: "Royal Lens Studio" }), "/lead");
  assert(cdHtml.includes('"/lead"') && !cdHtml.includes("priyavisuals.shop"));
  assert(checkHtmlScripts("site_custom_dom", cdHtml) >= 1);

  // 4. Verify C01..C25 bindings exist in wrangler.jsonc
  const wCfg = JSON.parse(fs.readFileSync("wrangler.jsonc", "utf8"));
  for (let i = 1; i <= 25; i++) {
    const bind = "C" + String(i).padStart(2, "0");
    assert(wCfg.d1_databases.some(d => d.binding === bind), "Missing DB binding " + bind);
  }

  assert.strictEqual(typeof pushNotifyAll, "function");
const engTxt = fs.readFileSync("engine.js", "utf8");
assert(engTxt.includes("__TRIAL_REPLY_LOCKED"));
assert(engTxt.includes("DhanvaFlow"));
assert(engTxt.includes('start_url: "/bot/?open=inbox"'));
assert(engTxt.includes("r2StreamResponse"));
assert(engTxt.includes("msgMediaUrl"));
assert(engTxt.includes('preload="auto"'));
assert(engTxt.includes("INFLIGHT_MEDIA"));
assert(clientHtml.includes("window.__PV_BASE="));

const emptyPackTenant = Object.assign({}, dummyTenant, { allowed_packs: "[]" });
const emptyPackHtml = injectClientHtml(APP, "/bot", emptyPackTenant, dummyUser, true);
assert(emptyPackHtml.includes('button[onclick*="saasOpenIndustryModal"]{display:none!important}'));

assert.strictEqual(typeof workerDefault.fetch, "function");
assert.strictEqual(typeof workerDefault.scheduled, "function");
assert.strictEqual(typeof installIndustryPack, "function");

// 5. Verify SaaS client HTML title & disabled hardcoded PV Frames replies
assert(clientHtml.includes("<title>Royal Lens Studio</title>"));
assert(!clientHtml.includes("PV Frames Automation"));
assert(!engTxt.includes("'PV Frames Automation'"));
const emptyDbMock = {
  prepare() {
    return {
      bind() { return this; },
      async all() { return { results: [] }; },
      async first() { return null; }
    };
  }
};
const saasMockEnv = { DB: emptyDbMock, __TENANT_SLUG: "dhanva", __TENANT_NAME: "DhanvaFlow", __TENANT_PUBLIC_URL: "https://priyavisuals.shop/bot/s/dhanva" };
const saasWel = await shopWelcomeCfg(saasMockEnv);
assert.strictEqual(saasWel.on, false, "SaaS welcome auto-reply must default OFF");
assert(saasWel.txt.includes("DhanvaFlow") && !saasWel.txt.includes("Priya Visuals"));
const saasAuto = await pvmAutoReplyCfg(saasMockEnv);
assert.strictEqual(saasAuto.calReplyOn, false, "SaaS calendar auto-reply must default OFF");
assert.strictEqual(saasAuto.budgetReplyOn, false, "SaaS low-budget auto-reply must default OFF");
assert.strictEqual(saasAuto.frameFaqOn, false, "SaaS frame FAQ auto-replies must default OFF");
const fakeRecv = (txt) => ({ type: "text", text: txt, conversation: { id: 1 } });
assert.strictEqual(await pvmCodReply(saasMockEnv, fakeRecv("cod advance")), false);
assert.strictEqual(await pvmPriceReply(saasMockEnv, fakeRecv("12x8 price")), false);
assert.strictEqual(await pvmFaqQuickReply(saasMockEnv, fakeRecv("calendar")), false);
assert.strictEqual(await pvmFaqQuickReply(saasMockEnv, fakeRecv("250 budget")), false);
assert.strictEqual(await pvmFaqQuickReply(saasMockEnv, fakeRecv("quality eppadi")), false);

// 6. Verify 100% Fresh Code (Zero Priya Visuals / Thevaram / 625530 / 6385141101 / 7708809913 / 12x8 Single)
for (const fname of ["engine.js", "master-ui.js", "client-site.js", "industry-packs.js"]) {
  const ftxt = fs.readFileSync(fname, "utf8");
  const hit = ftxt.match(/Priya\s+Visuals|Thevaram|625530|6385141101|7708809913|1400880003|12x8 Single/i);
  assert(!hit, `Legacy string leaked in ${fname}: ${hit && hit[0]}`);
}

// 7. Verify 8 Royal Website Themes (including 3 extra Light Themes), Custom Theme Loader & Sanitizer
const themeIds = Object.keys(WEBSITE_THEMES);
assert.strictEqual(themeIds.length, 8, "Expected 8 royal themes (3 dark + 5 light)");
assert.strictEqual(WEBSITE_THEMES.pearl_rose_gold.heroLight, true);
assert.strictEqual(WEBSITE_THEMES.sandalwood_lotus.heroLight, true);
assert.strictEqual(WEBSITE_THEMES.sky_sapphire_light.heroLight, true);
for (const tid of themeIds) {
  const html = renderClientSiteHtml("/bot", Object.assign({}, dummyTenant, {
    industry: "wedding",
    business_name: "Royal Lens Studio",
    website_json: JSON.stringify({ theme_id: tid })
  }));
  assert(html.includes(WEBSITE_THEMES[tid].heroBg) && (html.includes("Cormorant Garamond") || html.includes("Playfair Display")), `Theme ${tid} missing expected styling`);
  assert(checkHtmlScripts("royal_" + tid, html) >= 1);
}
const customThemeHtml = renderClientSiteHtml("/bot", Object.assign({}, dummyTenant, {
  industry: "wedding",
  business_name: "Custom Studio",
  website_json: JSON.stringify({
    theme_id: "custom",
    custom_theme: { name: "Velvet Rose", heroBg: "#2B0916", pageBg: "#FFF5F8", accent: "#E11D48" },
    custom_css: "h1{letter-spacing:2px}</style><script>alert(1)</script>"
  })
}));
assert(customThemeHtml.includes("#2B0916") && customThemeHtml.includes("h1{letter-spacing:2px}"));
assert(!customThemeHtml.includes("alert(1)"));
assert(checkHtmlScripts("royal_custom", customThemeHtml) >= 1);

// 8. Verify Google Drive Image Extraction & Embedded Website Gallery (No Outbound Drive Links)
const fId = "1AbCDefGhIjKlMnOpQrStUvWxYz012345";
const fldId = "9XyZAbCdEfGhIjKlMnOpQrStUvWxYz678";
assert.strictEqual(extractGdriveFileId(`https://drive.google.com/file/d/${fId}/view?usp=sharing`), fId);
assert.strictEqual(extractGdriveFileId(`https://drive.google.com/open?id=${fId}`), fId);
assert.strictEqual(extractGdriveFolderId(`https://drive.google.com/drive/folders/${fldId}?usp=drive_link`), fldId);
const gUrls = toGdriveImgUrls(`https://drive.google.com/file/d/${fId}/view`);
assert.strictEqual(gUrls.thumb, `https://lh3.googleusercontent.com/d/${fId}=w900`);
assert.strictEqual(gUrls.fallback, `https://drive.google.com/thumbnail?id=${fId}&sz=w900`);
const parsedLinks = parseGdriveLinksText(`https://drive.google.com/file/d/${fId}/view | Royal Mandap | Bridal`, "Wedding");
assert.strictEqual(parsedLinks.length, 1);
assert.strictEqual(parsedLinks[0].album, "Bridal");
assert.strictEqual(parsedLinks[0].caption, "Royal Mandap");
const galSiteHtml = renderClientSiteHtml("/bot", Object.assign({}, dummyTenant, {
  industry: "wedding",
  business_name: "Royal Lens Studio",
  website_json: JSON.stringify({
    theme_id: "royal_obsidian",
    hero_image: `https://drive.google.com/file/d/${fId}/view`,
    gallery: [{ id: fId, album: "Bridal", caption: "Royal Mandap" }, { id: "2BcDefGhIjKlMnOpQrStUvWxYz012345", album: "Candid", caption: "First Look" }]
  })
}));
assert(galSiteHtml.includes(`https://lh3.googleusercontent.com/d/${fId}=w900`));
assert(galSiteHtml.includes("lbOpen(") && galSiteHtml.includes("imgFallback(this)"));
assert(!galSiteHtml.includes("href=\"https://drive.google.com"), "Website must display photos directly, not link out to Drive");
assert(checkHtmlScripts("royal_gallery", galSiteHtml) >= 1);

// 8B. Verify 12+ Named Clients (>10 clients & >60 photos) render with Client Names
const manyClients = [];
const manyPhotos = [];
for (let ci = 1; ci <= 12; ci++) {
  const cname = `Client Couple ${ci}`;
  manyClients.push({ name: cname, tag: "Wedding", folder_url: `https://drive.google.com/drive/folders/9XyZAbCdEfGhIjKlMnOpQrStUvWx_${ci}` });
  for (let pi = 1; pi <= 6; pi++) {
    manyPhotos.push({ id: `1AbCDefGhIjKlMnOpQrStUvWxYz_${ci}_${pi}`, album: cname, caption: `Shot ${pi}` });
  }
}
const manyTenant = Object.assign({}, dummyTenant, {
  industry: "wedding",
  business_name: "Royal Lens Studio",
  website_json: JSON.stringify({ theme_id: "royal_obsidian", clients: manyClients, gallery: manyPhotos })
});
const resolvedMany = resolveTenantSite(manyTenant);
assert.strictEqual(resolvedMany.gallery.length, 72);
assert.strictEqual(resolvedMany.client_albums.length, 12);
const manyHtml = renderClientSiteHtml("/bot", manyTenant);
for (let ci = 1; ci <= 12; ci++) {
  assert(manyHtml.includes(`Client Couple ${ci}`), `Missing named client Client Couple ${ci}`);
}
assert(manyHtml.includes("clientCardsGrid") && manyHtml.includes("pickClientAlbum("));
assert(checkHtmlScripts("royal_many_clients", manyHtml) >= 1);

// 9. Verify Shopify, WooCommerce & Custom Store Integrations + HMAC + UI Modals
assert.strictEqual(typeof engineTriggerStoreAction, "function");
const sCfg = normalizeStoreCfg("{}", true);
assert(sCfg.secret_key.length >= 16);
const expectedHmac = crypto.createHmac("sha256", "sh_sec_1").update('{"id":101}').digest("base64");
assert.strictEqual(await hmacSha256Base64("sh_sec_1", '{"id":101}'), expectedHmac);

const shopifyOrder = parseStoreWebhookPayload("shopify", "orders/create", JSON.stringify({
  order_number: 4521,
  currency: "INR",
  total_price: "2499.00",
  customer: { first_name: "Anitha", last_name: "R", phone: "+91 9876543210" },
  line_items: [{ name: "Silk Saree", quantity: 1 }]
}));
assert.strictEqual(shopifyOrder.eventKey, "order_create");
assert.strictEqual(shopifyOrder.orderId, "4521");
assert.strictEqual(shopifyOrder.name, "Anitha R");
assert(shopifyOrder.items.includes("Silk Saree"));

const shopifyFulfill = parseStoreWebhookPayload("shopify", "orders/fulfilled", JSON.stringify({
  order_number: 4521,
  customer: { first_name: "Anitha", phone: "9876543210" },
  fulfillments: [{ tracking_company: "DTDC", tracking_number: "D998877", tracking_url: "https://dtdc.in/D998877" }]
}));
assert.strictEqual(shopifyFulfill.eventKey, "order_fulfilled");
assert.strictEqual(shopifyFulfill.carrier, "DTDC");
assert.strictEqual(shopifyFulfill.trackingNumber, "D998877");

const wooOrder = parseStoreWebhookPayload("woocommerce", "order.created", JSON.stringify({
  number: "WC-88",
  currency: "INR",
  total: "1299",
  billing: { first_name: "Karthik", last_name: "M", phone: "919876501234" },
  line_items: [{ name: "Photo Gift Box", quantity: 2 }]
}));
assert.strictEqual(wooOrder.eventKey, "order_created");
assert.strictEqual(wooOrder.orderId, "WC-88");
assert(wooOrder.items.includes("2x Photo Gift Box"));

const custWh = parseStoreWebhookPayload("custom", "lead", JSON.stringify({
  phone: "9876543210",
  name: "Deepa",
  order_id: "WEB-7",
  product: "Bridal Shoot",
  amount: "Rs 45,000"
}));
assert.strictEqual(custWh.eventKey, "lead_or_order");
assert.strictEqual(custWh.name, "Deepa");
assert.strictEqual(custWh.items, "Bridal Shoot");

assert(clientHtml.includes("saasOpenStoreModal") && clientHtml.includes("saasOpenSiteModal"));
assert(clientHtml.includes("Gallery (") && clientHtml.includes("Videos (") && clientHtml.includes("Store Connect"));

// 10. Verify Packages Tab, Editable Tab Labels, Videos Embed, Free Community Themes & External HTML Mode
assert.strictEqual(Object.keys(COMMUNITY_FREE_THEMES).length, 6);
const vidDrv = toVideoEmbed(`https://drive.google.com/file/d/${fId}/view?usp=sharing`);
assert.strictEqual(vidDrv.kind, "gdrive");
assert.strictEqual(vidDrv.embedUrl, `https://drive.google.com/file/d/${fId}/preview`);
const vidYt = toVideoEmbed("https://youtu.be/dQw4w9WgXcQ");
assert.strictEqual(vidYt.kind, "youtube");
assert(vidYt.embedUrl.includes("youtube.com/embed/dQw4w9WgXcQ"));
const parsedVids = parseVideoLinksText(`https://drive.google.com/file/d/${fId}/view | Wedding Teaser | Candid`, "Films");
assert.strictEqual(parsedVids.length, 1);
assert.strictEqual(parsedVids[0].title, "Wedding Teaser");

const tabbedTenant = Object.assign({}, dummyTenant, {
  industry: "wedding",
  business_name: "Royal Lens Studio",
  website_json: JSON.stringify({
    theme_id: "floral_pastel_blush",
    packages_tab_label: "Packages & Rates",
    gallery_tab_label: "Our Portfolio",
    videos_tab_label: "Wedding Films",
    packages: [
      { name: "Platinum Royal", price: "Rs 85,000", tag: "VIP", desc: "Full 2-day coverage", features: ["Candid + Traditional", "4K Drone Highlight Film", "250-Sheet Album"] }
    ],
    gallery: [{ id: fId, album: "Karthik & Priya", caption: "Mandap" }],
    videos: parsedVids
  })
});
const tabbedHtml = renderClientSiteHtml("/bot", tabbedTenant);
assert(tabbedHtml.includes("viewHome") && tabbedHtml.includes("viewPackages") && tabbedHtml.includes("viewGallery") && tabbedHtml.includes("viewVideos"));
assert(tabbedHtml.includes("Packages &amp; Rates") && tabbedHtml.includes("Our Portfolio") && tabbedHtml.includes("Wedding Films"));
assert(tabbedHtml.includes("Candid + Traditional") && tabbedHtml.includes("4K Drone Highlight Film"));
assert(tabbedHtml.includes(`https://drive.google.com/file/d/${fId}/preview`));
assert(!/&#128|&#127|&#10022|\uD83D/.test(tabbedHtml), "Public client site must stay icon/emoji free");
assert(checkHtmlScripts("tabbed_site_videos", tabbedHtml) >= 1);

const extHtmlSite = renderClientSiteHtml("/bot", Object.assign({}, dummyTenant, {
  business_name: "External Studio",
  phone: "9876543210",
  website_json: JSON.stringify({ custom_html: "<!doctype html><html><head></head><body><h1>{{business_name}}</h1></body></html>" })
}));
assert(extHtmlSite.includes("<h1>External Studio</h1>") && extHtmlSite.includes("dfDock") && extHtmlSite.includes("wa.me/919876543210"));

// 11. Verify Gallery Tab Always Visible + Custom Action Buttons (Max 5)
const emptyGalTenant = Object.assign({}, dummyTenant, {
  industry: "wedding",
  business_name: "Gallery Check Studio",
  website_json: JSON.stringify({
    custom_buttons: [
      { label: "Packages", style: "primary", action: "tab_packages" },
      { label: "Our Gallery", style: "outline", action: "tab_gallery" },
      { label: "Special Offer", style: "outline", action: "popup", target: "Monsoon Offer", detail: "Flat 15% OFF on bookings" },
      { label: "Instagram", style: "outline", action: "url", target: "https://instagram.com/demo" },
      { label: "Book Date", style: "outline", action: "book" },
      { label: "Extra 6th Ignored", style: "outline", action: "book" }
    ]
  })
});
const emptyGalResolved = resolveTenantSite(emptyGalTenant);
assert.strictEqual(emptyGalResolved.custom_buttons.length, 5, "Must enforce max 5 custom buttons");
const emptyGalHtml = renderClientSiteHtml("/bot", emptyGalTenant);
assert(emptyGalHtml.includes("viewGallery") && emptyGalHtml.includes("Gallery showcase is being curated"));
assert(emptyGalHtml.includes("runCustomBtn(0)") && emptyGalHtml.includes("Special Offer") && !emptyGalHtml.includes("Extra 6th Ignored"));
assert(checkHtmlScripts("empty_gal_5btns", emptyGalHtml) >= 1);

// 12. Verify PDF Compliance, Legal Pages, Executive Colors & Multi-Courier Hub
assert(landingHtml.includes("Built on WhatsApp Cloud API"));
assert(landingHtml.includes("0% DhanvaFlow Markup") && landingHtml.includes("billed separately by Meta"));
assert(landingHtml.includes('id="trAgree"') && landingHtml.includes("/bot/privacy") && landingHtml.includes("/bot/terms") && landingHtml.includes("/bot/refund"));
assert(!landingHtml.includes("Official WhatsApp Automation"));
assert(clientHtml.includes("--nav:#0F172A") && clientHtml.includes("--accent:#059669"));
assert(clientHtml.includes("saasOpenCourierModal") && clientHtml.includes("saasInjectExecutiveExtras"));
for (const kind of ["privacy", "terms", "refund", "contact"]) {
  const lh = renderLegalHtml("/bot", kind);
  assert(lh.includes("Built on WhatsApp Cloud API") && !lh.includes("Priya Visuals"));
}
for (const pid of ["shiprocket", "nimbuspost", "shipmozo", "delhivery", "shadowfax", "bluedart", "ekart", "xpressbees", "dtdc", "indiapost", "stcourier", "tpc", "tirupati", "universal", "custom"]) {
  assert(COURIER_PARTNERS.some(p => p.id === pid), "Missing courier partner: " + pid);
}
assert.strictEqual(normalizeCourierStatus("Out For Delivery Today"), "out_for_delivery");
assert.strictEqual(normalizeCourierStatus("NDR - Customer Not Available"), "ndr");
assert.strictEqual(normalizeCourierStatus("Delivered"), "delivered");
const srParsed = parseCourierWebhookPayload("shiprocket", JSON.stringify({ awb: "SR12345", current_status: "Out For Delivery", courier_name: "Delhivery Surface", customer_phone: "919876543210", customer_name: "Arun" }));
assert.strictEqual(srParsed.awb, "SR12345");
assert.strictEqual(srParsed.normStatus, "out_for_delivery");
assert.strictEqual(srParsed.subCarrier, "Delhivery Surface");
const dlParsed = parseCourierWebhookPayload("delhivery", JSON.stringify({ Shipment: { AWB: "DL9988", Status: { Status: "NDR - Door Locked", StatusLocation: "Madurai Hub" }, Consignee: { Name: "Priya", Telephone: "9876543210" } } }));
assert.strictEqual(dlParsed.awb, "DL9988");
assert.strictEqual(dlParsed.normStatus, "ndr");
assert(buildCarrierTrackUrl("delhivery", "DL9988").includes("delhivery.com/track/package/DL9988"));
assert(buildCourierAlertText("ndr", { name: "Arun", carrier: "Shiprocket", awb: "SR123" }).includes("REATTEMPT"));

// 13. Verify AES-256-GCM encryption + plaintext legacy fallback + ROI / Export UI hooks
const encEnv = { SAAS_ENC_KEY: "test_secret_key_for_unit_test_2026" };
const origTok = "EAA_TEST_META_TOKEN_123456";
const encTok = await encryptSecret(origTok, encEnv);
assert(encTok.startsWith("enc:v1:") && !encTok.includes(origTok), "Token must encrypt cleanly");
assert.strictEqual(await decryptSecret(encTok, encEnv), origTok);
assert.strictEqual(await decryptSecret("legacy_plain_token", encEnv), "legacy_plain_token");
assert(clientHtml.includes("/api/saas/roi-stats") && clientHtml.includes("/api/saas/export-csv"));
assert(landingHtml.includes("E-Commerce") && landingHtml.includes("Real Estate"));

// 14. Verify Durable Object InboxHub WebSockets + Cloudflare Queue Consumer & Client Hooks
assert.strictEqual(typeof InboxHub, "function");
assert.strictEqual(typeof workerDefault.queue, "function");
const sentWsPayloads = [];
const mockHub = new InboxHub({ getWebSockets: () => [{ send: p => sentWsPayloads.push(p), close: () => {} }] }, {});
const bcastRes = await mockHub.fetch(new Request("https://inbox-hub.internal/broadcast", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ type: "inbox_event", kind: "inbound", conversation_id: 42 })
}));
assert.strictEqual(bcastRes.status, 200);
assert.strictEqual(sentWsPayloads.length, 1);
assert(sentWsPayloads[0].includes('"kind":"inbound"'));
assert(APP.includes("connectInboxWs") && APP.includes("/api/saas/ws") && APP.includes("bcWatchQueue"));
assert(checkHtmlScripts("app_engine", APP) >= 1);

// 15. Verify Meta Tech Provider, Data Deletion, Central Webhook & Coexistence Onboarding
const tpMasterHtml = renderMasterHtml("/bot", { name: "Admin", email: "admin@dhanvaflow.in" }, publicIndustrySummary());
assert(tpMasterHtml.includes("saveMasterMeta") && tpMasterHtml.includes("/master/meta-cfg") && tpMasterHtml.includes("copyAppReviewNotes"));
assert(checkHtmlScripts("tp_master_panel", tpMasterHtml) >= 1);
const delHtml = renderLegalHtml("/bot", "deletion");
assert(delHtml.includes("User Data Deletion Instructions") && delHtml.includes("priyavisuals2015@gmail.com"));
assert(APP.includes("whatsapp_business_app_onboarding") && APP.includes("sessionInfoVersion:'3'") && APP.includes("esConnect(true)"));
const engSrc = fs.readFileSync("engine.js", "utf8");
assert(engSrc.includes("cod_recoveries") && engSrc.includes("/api/cod/recoveries") && engSrc.includes("/api/leads/site-visits"));
assert(APP.includes("codRecLoad") && APP.includes("svLoad"));
const propertyPack = INDUSTRY_PACKS.find(p => p.id === "realestate");
assert(propertyPack.flow.nodes.some(n => n.config && n.config.var_name === "visit_day"));
assert(propertyPack.flow.nodes.some(n => n.config && n.config.label === "Site Visit Booked"));
assert(engSrc.includes("smb_message_echoes") && engSrc.includes("smb_app_state_sync") && engSrc.includes("saveEchoMessage") && engSrc.includes("saveHistoryBatch") && engSrc.includes("is_coexistence"));
assert(engSrc.includes('label: "Vanthu Ecom Premium"') && engSrc.includes('label: "General"'));
assert(engSrc.includes("shop_customers") && engSrc.includes("shop_customer_sessions") && engSrc.includes("shop_payment_intents"));
assert(engSrc.includes("runShopCartRecovery") && engSrc.includes("status='APPROVED'") && engSrc.includes("cart_recover_minutes"));
assert(engSrc.includes("shopAuthPrompt") && engSrc.includes("shopRazorpayCheckout") && APP.includes("cart_recover_minutes"));

// Mock MASTER_DB to test workerDefault.fetch routes: /bot/data-deletion & /bot/wh
const mockMasterEnv = {
  MASTER_DB: {
    prepare: (sql) => ({
      bind: (..._args) => ({
        first: async () => sql.includes("saas_autopay_cfg") ? { meta_app_id: "123456", meta_app_secret: "tp_secret_key", meta_config_id: "cfg_999", meta_verify_token: "df_verify_tok", gstin: "33BQHPL4753K1ZL", require_autopay_trial: 0 } : null,
        all: async () => ({ results: sql.includes("PRAGMA table_info(tenants)") ? ["allowed_packs","trial_cust_limit","billing_cycle","industry","website_json","store_cfg_json","custom_domain","limits_json","courier_webhook_key"].map(n => ({ name: n })) : (sql.includes("PRAGMA table_info(saas_trial_requests)") ? ["notes","password_hash","razorpay_sub_id","razorpay_payment_id"].map(n => ({ name: n })) : (sql.includes("PRAGMA table_info(saas_autopay_cfg)") ? ["require_autopay_trial","fcm_service_account","apk_r2_key","apk_updated_at","meta_app_id","meta_app_secret","meta_config_id","meta_verify_token"].map(n => ({ name: n })) : [])) }),
        run: async () => ({ success: true })
      }),
      first: async () => sql.includes("saas_autopay_cfg") ? { meta_app_id: "123456", meta_app_secret: "tp_secret_key", meta_config_id: "cfg_999", meta_verify_token: "df_verify_tok", gstin: "33BQHPL4753K1ZL", require_autopay_trial: 0 } : null,
      all: async () => ({ results: sql.includes("PRAGMA table_info(tenants)") ? ["allowed_packs","trial_cust_limit","billing_cycle","industry","website_json","store_cfg_json","custom_domain","limits_json","courier_webhook_key"].map(n => ({ name: n })) : (sql.includes("PRAGMA table_info(saas_trial_requests)") ? ["notes","password_hash","razorpay_sub_id","razorpay_payment_id"].map(n => ({ name: n })) : (sql.includes("PRAGMA table_info(saas_autopay_cfg)") ? ["require_autopay_trial","fcm_service_account","apk_r2_key","apk_updated_at","meta_app_id","meta_app_secret","meta_config_id","meta_verify_token"].map(n => ({ name: n })) : [])) }),
      run: async () => ({ success: true })
    }),
    batch: async () => []
  }
};
const delGet = await workerDefault.fetch(new Request("https://priyavisuals.shop/bot/data-deletion"), mockMasterEnv, {});
assert.strictEqual(delGet.status, 200);
assert((await delGet.text()).includes("User Data Deletion Instructions"));

const payB64 = Buffer.from(JSON.stringify({ user_id: "meta_u_42", algorithm: "HMAC-SHA256", issued_at: 1700000000 })).toString("base64url");
const sigB64 = crypto.createHmac("sha256", "tp_secret_key").update(payB64).digest("base64url");
const delPost = await workerDefault.fetch(new Request("https://priyavisuals.shop/bot/data-deletion", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: "signed_request=" + encodeURIComponent(sigB64 + "." + payB64)
}), mockMasterEnv, {});
assert.strictEqual(delPost.status, 200);
const delJson = await delPost.json();
assert(delJson.confirmation_code.startsWith("DFDEL-") && delJson.url.includes("/bot/data-deletion?code="));

const whOk = await workerDefault.fetch(new Request("https://priyavisuals.shop/bot/wh?hub.mode=subscribe&hub.verify_token=df_verify_tok&hub.challenge=CHAL99"), mockMasterEnv, {});
assert.strictEqual(whOk.status, 200);
assert.strictEqual(await whOk.text(), "CHAL99");
const whBad = await workerDefault.fetch(new Request("https://priyavisuals.shop/bot/wh?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=CHAL99"), mockMasterEnv, {});
assert.strictEqual(whBad.status, 403);

console.log("ALL 15 TECH PROVIDER, COEXISTENCE, INDUSTRY PACKS, ENCRYPTION, ROI, CSV EXPORT, WEBSOCKETS & MULTI-COURIER CHECKS PASSED!");
