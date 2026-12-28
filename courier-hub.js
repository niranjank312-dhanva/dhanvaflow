// Multi-Courier Partner Hub for DhanvaFlow
// Supports Aggregators (Shiprocket, NimbusPost, Shipmozo), Direct Carriers (Delhivery, Shadowfax,
// Ekart, Blue Dart, Xpressbees, DTDC, India Post), South India Regional (ST Courier, TPC, Tirupati),
// and Universal/Custom Couriers via unified webhooks + AWB sync.

export const COURIER_PARTNERS = [
  {
    id: "shiprocket",
    name: "Shiprocket",
    category: "aggregator",
    badge: "25+ Couriers (1 Connect)",
    color: "#7C3AED",
    authFields: [
      { key: "email", label: "API User Email", type: "email", placeholder: "api-user@yourstore.com" },
      { key: "password", label: "API User Password", type: "password", placeholder: "Shiprocket API password" },
      { key: "token", label: "Or Saved Bearer Token (auto-filled on Test)", type: "password", placeholder: "Optional JWT token" }
    ],
    trackUrl: "https://shiprocket.co/tracking/{awb}",
    setupSteps: [
      "In Shiprocket: Settings -> API -> Configure -> Create an API User email & password.",
      "Enter that API Email & Password here and click Save & Test Connection.",
      "Copy the Webhook URL below and paste in Shiprocket: Settings -> API -> Webhooks -> Save."
    ]
  },
  {
    id: "nimbuspost",
    name: "NimbusPost",
    category: "aggregator",
    badge: "Aggregator • Fast COD",
    color: "#2563EB",
    authFields: [
      { key: "email", label: "Account Email", type: "email", placeholder: "you@brand.com" },
      { key: "password", label: "API Password / Secret", type: "password", placeholder: "NimbusPost password or key" }
    ],
    trackUrl: "https://ship.nimbuspost.com/shipping/tracking/{awb}",
    setupSteps: [
      "Open NimbusPost Dashboard -> Settings -> API & Webhooks.",
      "Copy our Webhook URL below and enable shipment scan push events.",
      "Optionally enter API credentials for direct AWB status checks."
    ]
  },
  {
    id: "shipmozo",
    name: "Shipmozo",
    category: "aggregator",
    badge: "Aggregator • AI NDR",
    color: "#0D9488",
    authFields: [
      { key: "public_key", label: "Public Key", type: "text", placeholder: "Shipmozo Public Key" },
      { key: "private_key", label: "Private Key", type: "password", placeholder: "Shipmozo Private Key" }
    ],
    trackUrl: "https://app.shipmozo.com/track-order/{awb}",
    setupSteps: [
      "Open Shipmozo -> Settings -> API Integration & Webhook.",
      "Paste Public/Private Key here and copy our Webhook URL into Shipmozo Webhook settings."
    ]
  },
  {
    id: "delhivery",
    name: "Delhivery",
    category: "direct",
    badge: "Delhivery One • Business API",
    color: "#DC2626",
    authFields: [
      { key: "api_token", label: "Delhivery API Token", type: "password", placeholder: "Token from track.delhivery.com" },
      { key: "client_name", label: "Client / Warehouse Name", type: "text", placeholder: "Optional Registered Client Name" }
    ],
    trackUrl: "https://www.delhivery.com/track/package/{awb}",
    setupSteps: [
      "In Delhivery One / CL Panel: Settings -> API Setup -> Copy your API Token.",
      "Paste Token here and click Test AWB / Save (live pull works instantly!).",
      "Share our Webhook URL with Delhivery Support to push real-time scan updates."
    ]
  },
  {
    id: "shadowfax",
    name: "Shadowfax Direct",
    category: "direct",
    badge: "Hyperlocal + Last-Mile",
    color: "#EA580C",
    authFields: [
      { key: "api_token", label: "Client API Token", type: "password", placeholder: "Shadowfax authorization token" }
    ],
    trackUrl: "https://tracker.shadowfax.in/#/track/{awb}",
    setupSteps: [
      "Request Webhook activation from your Shadowfax Key Account Manager.",
      "Give them our Webhook URL below and enter your API Token for live tracking."
    ]
  },
  {
    id: "bluedart",
    name: "Blue Dart",
    category: "direct",
    badge: "Express Air • Premium",
    color: "#1D4ED8",
    authFields: [
      { key: "login_id", label: "Customer Code / Login ID", type: "text", placeholder: "Blue Dart Login ID" },
      { key: "api_token", label: "License Key / API Token", type: "password", placeholder: "Blue Dart License Key" }
    ],
    trackUrl: "https://www.bluedart.com/tracking?trackFor=0&trackNo={awb}",
    setupSteps: [
      "Connect Blue Dart directly (or via Shiprocket/NimbusPost for instant setup).",
      "Paste our Webhook URL in your Blue Dart push feed or middleware."
    ]
  },
  {
    id: "ekart",
    name: "Ekart Logistics",
    category: "direct",
    badge: "High-Volume Surface",
    color: "#0284C7",
    authFields: [
      { key: "api_token", label: "Merchant Code / API Key", type: "password", placeholder: "Ekart API Key" }
    ],
    trackUrl: "https://ekartlogistics.com/shipmenttrack/{awb}",
    setupSteps: [
      "Enter your Ekart API Key (or connect Ekart through Shiprocket).",
      "Configure our Webhook URL in Ekart Merchant Portal for live status push."
    ]
  },
  {
    id: "xpressbees",
    name: "Xpressbees",
    category: "direct",
    badge: "COD + Express Pan-India",
    color: "#CA8A04",
    authFields: [
      { key: "email", label: "Registered Email", type: "email", placeholder: "you@brand.com" },
      { key: "api_token", label: "API Key / Password", type: "password", placeholder: "Xpressbees Key" }
    ],
    trackUrl: "https://www.xpressbees.com/track?awb={awb}",
    setupSteps: [
      "Open Xpressbees Client Portal -> API / Webhook settings.",
      "Paste our Webhook URL below to automate Out-for-Delivery & NDR WhatsApp alerts."
    ]
  },
  {
    id: "dtdc",
    name: "DTDC",
    category: "direct",
    badge: "Pan-India Franchise Network",
    color: "#1E40AF",
    authFields: [
      { key: "api_token", label: "DTDC API Key / Customer Code", type: "password", placeholder: "DTDC API Key" }
    ],
    trackUrl: "https://www.dtdc.in/tracking.asp?strCnno={awb}",
    setupSteps: [
      "Enter DTDC API Key (or Customer Code for automatic AWB tracking link generation).",
      "Paste our Webhook URL in DTDC MyDTDC / enterprise push callback."
    ]
  },
  {
    id: "indiapost",
    name: "India Post",
    category: "direct",
    badge: "Speed Post • Rural Reach",
    color: "#B91C1C",
    authFields: [
      { key: "username", label: "Portal Username (Optional)", type: "text", placeholder: "India Post API user" },
      { key: "password", label: "Portal Password (Optional)", type: "password", placeholder: "India Post password" }
    ],
    trackUrl: "https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx",
    setupSteps: [
      "Already built into your Tracking tab (supports India Post webhooks & batch sync).",
      "Use 17TRACK / TrackingMore below if you don't have direct India Post enterprise API credentials."
    ]
  },
  {
    id: "stcourier",
    name: "ST Courier",
    category: "regional",
    badge: "Tamil Nadu & South India #1",
    color: "#059669",
    authFields: [
      { key: "client_code", label: "ST Client / Branch Code", type: "text", placeholder: "Optional ST Customer Code" },
      { key: "api_token", label: "API Key (if provided)", type: "password", placeholder: "Optional API Token" }
    ],
    trackUrl: "https://stcourier.com/track/shipment",
    setupSteps: [
      "ST Courier parcels booked offline or via branch portal work automatically with ST tracking link + WhatsApp alerts.",
      "Optional: connect Universal (TrackingMore / 17TRACK) below for automatic live scan updates."
    ]
  },
  {
    id: "tpc",
    name: "The Professional Couriers",
    category: "regional",
    badge: "South India District Reach",
    color: "#0F766E",
    authFields: [
      { key: "client_code", label: "Account Code (Optional)", type: "text", placeholder: "TPC Client Code" }
    ],
    trackUrl: "https://www.tpcindia.com/track.aspx?id={awb}",
    setupSteps: [
      "Add AWB numbers in Customer Chat / Billing / Tracking -> auto-sends Professional Couriers live tracking link."
    ]
  },
  {
    id: "tirupati",
    name: "Shree Tirupati Courier",
    category: "regional",
    badge: "Regional Express",
    color: "#B45309",
    authFields: [
      { key: "client_code", label: "Account Code (Optional)", type: "text", placeholder: "Tirupati Client Code" }
    ],
    trackUrl: "https://www.shreetirupaticourier.net/",
    setupSteps: [
      "Add AWB numbers during dispatch to send customers instant tracking link & WhatsApp confirmation."
    ]
  },
  {
    id: "universal",
    name: "Universal 200+ Couriers",
    category: "universal",
    badge: "TrackingMore / 17TRACK",
    color: "#334155",
    authFields: [
      { key: "tm_api_key", label: "TrackingMore API Key", type: "password", placeholder: "TrackingMore key (200+ Indian & global couriers)" },
      { key: "t17_token", label: "17TRACK Token (Optional)", type: "password", placeholder: "17TRACK v2.4 token" }
    ],
    trackUrl: "https://www.trackingmore.com/track/en/{awb}",
    setupSteps: [
      "Best for local couriers without their own API (ST Courier, Professional, Trackon, Shree Maruti).",
      "Paste your TrackingMore or 17TRACK key here and copy our Webhook URL into their webhook panel."
    ]
  },
  {
    id: "custom",
    name: "Custom Courier / Webhook",
    category: "universal",
    badge: "Any Local / Own Fleet",
    color: "#475569",
    authFields: [
      { key: "carrier_name", label: "Courier Display Name", type: "text", placeholder: "Eg: Porter / Own Rider / Trackon" },
      { key: "custom_track_url", label: "Tracking URL Pattern (use {awb})", type: "text", placeholder: "https://yourcourier.in/track?id={awb}" }
    ],
    trackUrl: "https://shiprocket.co/tracking/{awb}",
    setupSteps: [
      "Configure any custom courier URL pattern using {awb} placeholder.",
      "Send JSON POST to our Custom Webhook URL to trigger instant WhatsApp status updates."
    ]
  }
];

export function buildCarrierTrackUrl(partnerId, awb, customPattern = "") {
  const cleanAwb = String(awb || "").trim();
  const id = String(partnerId || "").toLowerCase().trim();
  if (customPattern && customPattern.includes("{awb}")) {
    return customPattern.replace(/\{awb\}/gi, encodeURIComponent(cleanAwb));
  }
  const p = COURIER_PARTNERS.find(x => x.id === id);
  const tpl = (p && p.trackUrl) || "https://www.trackingmore.com/track/en/{awb}";
  return cleanAwb ? tpl.replace(/\{awb\}/gi, encodeURIComponent(cleanAwb)) : tpl.replace(/\{awb\}/gi, "");
}

export function normalizeCourierStatus(raw) {
  const s = String(raw || "").toLowerCase().trim();
  if (!s) return "in_transit";
  if (/deliver|pod|dlvd|completed/.test(s) && !/out\s*for|undeliver|attempt|fail|return|rto/.test(s)) return "delivered";
  if (/out\s*for\s*delivery|\bofd\b|with\s*delivery|rider\s*assigned|dispatched\s*to\s*consignee|\boo\b/.test(s)) return "out_for_delivery";
  if (/\brto\b|return\s*to\s*origin|returning|returned\s*to\s*shipper/.test(s)) return "rto";
  if (/\bndr\b|undeliver|failed\s*attempt|hold|exception|door\s*lock|refused|reschedul|address\s*issue|not\s*available/.test(s)) return "ndr";
  if (/pick\s*up|picked|collected/.test(s)) return "picked_up";
  if (/manifest|booked|label|ready\s*to\s*ship|created|item\s*booked/.test(s)) return "manifested";
  return "in_transit";
}

export function courierStageLabel(normStatus) {
  const map = {
    manifested: "Manifested / Packed",
    picked_up: "Picked Up",
    in_transit: "In Transit",
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
    ndr: "Hold / NDR (Action Needed)",
    rto: "RTO (Returning)"
  };
  return map[normStatus] || "In Transit";
}

export function parseCourierWebhookPayload(partnerId, rawBody) {
  let d = {};
  try { d = JSON.parse(rawBody || "{}"); } catch (e) { d = {}; }
  const p = String(partnerId || "custom").toLowerCase();

  // Handle Delhivery nested Shipment object
  const delhiveryShip = d && d.Shipment ? d.Shipment : (Array.isArray(d && d.ShipmentData) && d.ShipmentData[0] ? d.ShipmentData[0].Shipment : null);
  if (delhiveryShip) {
    const st = delhiveryShip.Status || {};
    const awb = String(delhiveryShip.AWB || d.awb || d.waybill || "").trim();
    const rawStatus = String(st.Status || st.Instructions || delhiveryShip.StatusType || "").trim();
    const loc = String(st.StatusLocation || delhiveryShip.Origin || "").trim();
    const phone = String((delhiveryShip.Consignee && (delhiveryShip.Consignee.Telephone || delhiveryShip.Consignee.Phone)) || d.phone || "").trim();
    const name = String((delhiveryShip.Consignee && delhiveryShip.Consignee.Name) || d.customer_name || "").trim();
    const orderRef = String(delhiveryShip.ReferenceNo || d.order_id || "").trim();
    const norm = normalizeCourierStatus(rawStatus);
    return { awb, orderRef, phone, name, subCarrier: "Delhivery", rawStatus: rawStatus || "In Transit", normStatus: norm, location: loc };
  }

  // Handle TrackingMore v4 data object
  const tmData = (d && d.data && !Array.isArray(d.data)) ? d.data : null;
  if (tmData && (tmData.tracking_number || tmData.delivery_status)) {
    const awb = String(tmData.tracking_number || "").trim();
    const rawStatus = String(tmData.delivery_status || tmData.substatus || "In Transit").trim();
    const subCarrier = String(tmData.courier_code || "Universal").trim();
    const loc = String(tmData.latest_checkpoint_time || "").trim();
    const phone = String(tmData.customer_phone || "").trim();
    const name = String(tmData.customer_name || "").trim();
    const orderRef = String(tmData.order_number || "").trim();
    return { awb, orderRef, phone, name, subCarrier, rawStatus, normStatus: normalizeCourierStatus(rawStatus), location: loc };
  }

  // Handle Shiprocket / NimbusPost / Shipmozo / Shadowfax / Custom flat payloads
  const latestScan = (Array.isArray(d.scans) && d.scans[0]) || (Array.isArray(d.tracking_data && d.tracking_data.shipment_track_activities) && d.tracking_data.shipment_track_activities[0]) || null;
  const awb = String(d.awb || d.awb_no || d.awb_number || d.waybill || d.tracking_number || "").trim();
  const rawStatus = String(
    d.current_status ||
    d.shipment_status ||
    d.status ||
    d.event ||
    (latestScan && (latestScan.activity || latestScan.status)) ||
    "In Transit"
  ).trim();
  const subCarrier = String(d.courier_name || d.courier || d.carrier || (COURIER_PARTNERS.find(x => x.id === p) || {}).name || p).trim();
  const loc = String(d.current_location || d.location || d.city || (latestScan && latestScan.location) || "").trim();
  const phone = String(d.customer_phone || d.phone || d.mobile || d.consignee_phone || "").trim();
  const name = String(d.customer_name || d.name || d.consignee_name || "").trim();
  const orderRef = String(d.order_id || d.sr_order_id || d.reference_number || "").trim();
  return {
    awb,
    orderRef,
    phone,
    name,
    subCarrier,
    rawStatus,
    normStatus: normalizeCourierStatus(rawStatus),
    location: loc
  };
}

export function defaultAutoNotifyCfg() {
  return {
    manifested: false,
    picked_up: false,
    in_transit: false,
    out_for_delivery: true,
    delivered: true,
    ndr: true,
    rto: false
  };
}

export function buildCourierAlertText(stage, info = {}) {
  const cname = info.name || "Customer";
  const carrier = info.carrier || "Courier";
  const awb = info.awb || "-";
  const link = info.trackingUrl || "";
  const biz = info.business || "Our Store";
  if (stage === "out_for_delivery") {
    return `🚚 *Out for Delivery!* Hi ${cname}, your ${biz} parcel via *${carrier}* (AWB: *${awb}*) is out for delivery today. Please keep your phone & payment/OTP ready.${link ? "\nTrack: " + link : ""}`;
  }
  if (stage === "delivered") {
    return `✅ *Delivered!* Thank you ${cname}! Your ${biz} order (AWB: *${awb}* via *${carrier}*) has been delivered. Reply anytime if you need help!`;
  }
  if (stage === "ndr") {
    return `⚠️ *Delivery Attempt Pending (Hold/NDR)*: Hi ${cname}, *${carrier}* could not complete delivery for AWB *${awb}*${info.location ? " (" + info.location + ")" : ""}. Reply *REATTEMPT* or share landmarks so we reschedule delivery right away!${link ? "\nTrack: " + link : ""}`;
  }
  if (stage === "rto") {
    return `↩️ *Parcel Returning (RTO)*: Hi ${cname}, your order AWB *${awb}* via *${carrier}* is marked for return to origin. Reply here if you'd like to re-dispatch.`;
  }
  if (stage === "picked_up" || stage === "manifested") {
    return `📦 *Dispatched!* Hi ${cname}, your ${biz} order is shipped via *${carrier}*.\nAWB: *${awb}*${link ? "\nTrack Live: " + link : ""}`;
  }
  return `📍 *Shipment Update (${info.rawStatus || "In Transit"})*: Hi ${cname}, your ${biz} parcel via *${carrier}* (AWB: *${awb}*)${info.location ? " is at *" + info.location + "*" : " has a new update"}.${link ? "\nTrack: " + link : ""}`;
}

export async function testAndLoginPartner(partnerId, creds = {}, awb = "") {
  const id = String(partnerId || "").toLowerCase();
  if (id === "shiprocket") {
    const email = String(creds.email || "").trim();
    const password = String(creds.password || "").trim();
    let token = String(creds.token || "").trim();
    if (email && password) {
      const r = await fetch("https://apiv2.shiprocket.in/v1/external/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.token) {
        return { ok: false, error: j.message || j.error || ("Shiprocket auth HTTP " + r.status) };
      }
      token = String(j.token);
    }
    if (!token) return { ok: false, error: "Enter Shiprocket API User Email & Password (or Bearer Token)" };
    if (awb) {
      const tr = await fetch("https://apiv2.shiprocket.in/v1/external/courier/track/awb/" + encodeURIComponent(awb), {
        headers: { authorization: "Bearer " + token }
      });
      const tj = await tr.json().catch(() => ({}));
      if (!tr.ok) return { ok: false, token, error: tj.message || ("Shiprocket track HTTP " + tr.status) };
      return { ok: true, token, tracking: tj };
    }
    return { ok: true, token, detail: "Shiprocket API connected & token verified!" };
  }

  if (id === "delhivery") {
    const tok = String(creds.api_token || "").trim();
    if (!tok) return { ok: false, error: "Enter Delhivery API Token" };
    const testAwb = awb || "000000000000";
    const r = await fetch("https://track.delhivery.com/api/v1/packages/json/?waybill=" + encodeURIComponent(testAwb), {
      headers: { authorization: "Token " + tok }
    });
    if (r.status === 401 || r.status === 403) return { ok: false, error: "Invalid Delhivery API Token (HTTP " + r.status + ")" };
    const j = await r.json().catch(() => ({}));
    return { ok: true, detail: awb ? "Delhivery AWB fetched!" : "Delhivery Token verified!", tracking: j };
  }

  if (id === "universal" && awb && creds.tm_api_key) {
    const r = await fetch("https://api.trackingmore.com/v4/trackings/get?tracking_numbers=" + encodeURIComponent(awb), {
      headers: { "Tracking-Api-Key": String(creds.tm_api_key).trim(), "content-type": "application/json" }
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, error: (j && j.meta && j.meta.message) || ("TrackingMore HTTP " + r.status) };
    return { ok: true, detail: "TrackingMore AWB fetched!", tracking: j };
  }

  return { ok: true, detail: "Saved credentials & Webhook URL ready!" };
}
