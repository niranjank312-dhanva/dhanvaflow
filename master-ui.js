export const ALL_TABS = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "automations", label: "Automations", icon: "⚡" },
  { id: "templates", label: "Templates", icon: "📄" },
  { id: "broadcast", label: "Broadcast", icon: "📣" },
  { id: "inbox", label: "Live Inbox", icon: "💬" },
  { id: "manual", label: "Manual Send", icon: "✉️" },
  { id: "sinbox", label: "Social Inbox", icon: "📱" },
  { id: "customers", label: "Customers", icon: "👥" },
  { id: "tracking", label: "Tracking", icon: "🚚" },
  { id: "gallery", label: "Gallery", icon: "🖼️" },
  { id: "numbers", label: "Numbers", icon: "📞" },
  { id: "codlabel", label: "Address Label", icon: "🏷️" },
  { id: "billing", label: "Billing", icon: "🧾" },
  { id: "appsale", label: "App Sale (Owner)", icon: "💼" },
  { id: "ads", label: "Ads Report", icon: "📈" },
  { id: "aiuse", label: "AI Usage", icon: "🧠" },
  { id: "customtemplates", label: "Custom Templates", icon: "🎨" },
  { id: "shop", label: "Shop", icon: "🛍️" },
  { id: "shoporders", label: "Shop Orders", icon: "📦" },
  { id: "shopsite", label: "Website", icon: "🌐" },
  { id: "agent", label: "AI Agent", icon: "🤖" },
  { id: "settings", label: "Settings", icon: "⚙️" }
];

const SHARED_CSS = `
*{box-sizing:border-box}
body{margin:0;font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F8FAFC;color:#0F172A;-webkit-font-smoothing:antialiased}
.wrap{max-width:1240px;margin:0 auto;padding:18px}
.authWrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at top right,#D1FAE5 0%,#F8FAFC 45%,#EFF6FF 100%)}
.card{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:24px;box-shadow:0 8px 30px rgba(15,23,42,.05)}
.authCard{width:100%;max-width:430px}
h1,h2,h3{margin:0 0 10px;color:#0F172A}
.muted{color:#64748B;font-size:13px}
label{display:block;font-size:12px;font-weight:700;color:#1E293B;margin:10px 0 4px}
input,select,textarea{width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:14px;background:#fff;color:#0F172A;transition:border-color .15s,box-shadow .15s}
input:focus,select:focus,textarea:focus{outline:none;border-color:#059669;box-shadow:0 0 0 3px rgba(5,150,105,.15)}
button{border:0;border-radius:10px;padding:10px 16px;font-size:14px;font-weight:700;cursor:pointer;background:#0F172A;color:#fff;transition:transform .12s,filter .15s,box-shadow .15s}
button:hover{filter:brightness(1.06)}
button:active{transform:translateY(1px)}
button:disabled{opacity:.55;cursor:not-allowed}
button.sec{background:#F1F5F9;color:#1E293B;border:1px solid #CBD5E1}
button.gold{background:linear-gradient(135deg,#059669 0%,#047857 100%);color:#fff;box-shadow:0 6px 18px rgba(5,150,105,.26)}
button.ok{background:#059669;color:#fff}
button.bad{background:#DC2626;color:#fff}
button.sm{padding:6px 10px;font-size:12px;border-radius:8px}
.err{color:#b91c1c;font-size:13px;font-weight:600;margin-top:8px}
.okMsg{color:#047857;font-size:13px;font-weight:600;margin-top:8px}
.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:16px}
.stat{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 16px}
.stat .v{font-size:24px;font-weight:800;color:#0F172A;margin-top:4px}
.topBar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:#0F172A;color:#fff;padding:14px 20px;border-radius:14px;margin-bottom:16px;border-bottom:2px solid #059669}
.topBar h2{color:#fff;margin:0;font-size:20px}
.badge{display:inline-block;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:700}
.b-ok{background:#DCFCE7;color:#065F46}.b-bad{background:#FEE2E2;color:#991B1B}.b-warn{background:#FEF3C7;color:#92400E}.b-info{background:#E0F2FE;color:#0369A1}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{padding:10px 8px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top}
th{font-size:11px;text-transform:uppercase;color:#64748b;background:#f8fafc}
.tabGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:8px;margin-top:8px}
.tabChip{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;font-size:13px;font-weight:600;cursor:pointer}
.tabChip input{width:auto;margin:0}
.modalBg{position:fixed;inset:0;background:rgba(15,23,42,.58);display:none;align-items:center;justify-content:center;padding:14px;z-index:100;overflow:auto}
.modalCard{background:#fff;border-radius:16px;padding:20px;width:100%;max-width:760px;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.25)}
`;

export function renderLoginHtml(base, needsSetup, packsSummary = [], hasRazorpay = false, requireAutoPay = true) {
  const b = JSON.stringify(base || "");
  if (needsSetup) {
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Master Setup</title>
<style>${SHARED_CSS}</style></head>
<body><div class="authWrap"><div class="card authCard">
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
    <div style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#D97706,#B45309);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px">DF</div>
    <div><h2 style="margin:0">Master Admin Setup</h2><div class="muted">Create your Super Admin account (one-time)</div></div>
  </div>
  <label>Your Name</label><input id="suName" value="DhanvaFlow Admin">
  <label>Master Email</label><input id="suEmail" type="email" placeholder="priyavisuals2015@gmail.com">
  <label>Master Password (min 6 chars)</label><input id="suPass" type="password" placeholder="Create strong password">
  <button style="width:100%;margin-top:14px" onclick="doSetup()">Create Master Account</button>
  <div id="err" class="err"></div>
</div></div>
<script>
var BASE=${b};
async function doSetup(){
  var e=document.getElementById('err');e.textContent='';
  try{
    var r=await fetch(BASE+'/api/master/bootstrap',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:document.getElementById('suName').value,email:document.getElementById('suEmail').value,password:document.getElementById('suPass').value}),credentials:'same-origin'});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok){e.textContent=d.error||'Setup failed';return}
    location.href=BASE||'/';
  }catch(x){e.textContent='Network error'}
}
</script></body></html>`;
  }

  const packsJson = JSON.stringify(packsSummary || []);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DhanvaFlow — WhatsApp Automation &amp; CRM Suite (Built on WhatsApp Cloud API)</title>
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
<style>
${SHARED_CSS}
html{scroll-behavior:smooth}
.lp-nav{position:sticky;top:0;z-index:45;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);border-bottom:1px solid #E2E8F0}
.lp-nav-in{max-width:1200px;margin:0 auto;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.lp-brand{display:flex;align-items:center;gap:10px}
.lp-logo{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#059669,#0F172A);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;box-shadow:0 4px 12px rgba(5,150,105,.25)}
.lp-hero{position:relative;overflow:hidden;background:radial-gradient(ellipse at 78% 18%,rgba(16,185,129,.22) 0%,rgba(15,23,42,0) 54%),linear-gradient(135deg,#070B14 0%,#0F172A 56%,#0E2420 100%);color:#fff;padding:62px 18px 56px;border-bottom:3px solid #059669}
.lp-in{max-width:1200px;margin:0 auto}
.lp-hero-grid{display:grid;grid-template-columns:1.18fr .82fr;gap:34px;align-items:center}
@media(max-width:900px){.lp-hero-grid{grid-template-columns:1fr}}
.lp-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:rgba(16,185,129,.15);border:1px solid rgba(52,211,153,.45);color:#A7F3D0;font-size:12px;font-weight:700;letter-spacing:.3px;margin-bottom:16px}
.lp-hero h1{color:#FFFFFF;font-size:clamp(30px,4.2vw,48px);line-height:1.13;margin:0 0 16px;font-weight:900;letter-spacing:-.5px}
.lp-hero h1 span{background:linear-gradient(90deg,#34D399,#6EE7B7,#FDE68A);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.lp-hero p{color:#CBD5E1;font-size:16px;line-height:1.65;max-width:650px;margin:0 0 24px}
.lp-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:28px;padding-top:22px;border-top:1px solid rgba(148,163,184,.22)}
@media(max-width:650px){.lp-stats{grid-template-columns:repeat(2,1fr)}}
.lp-stat b{display:block;font-size:20px;color:#34D399;font-weight:900}
.lp-stat span{font-size:12px;color:#CBD5E1}
.wa-mock{background:#FFFFFF;border-radius:20px;padding:16px;border:1px solid rgba(52,211,153,.45);box-shadow:0 24px 55px rgba(0,0,0,.45);color:#0F172A}
.wa-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #E2E8F0;margin-bottom:10px}
.wa-bub{padding:9px 12px;border-radius:12px;font-size:12.5px;line-height:1.45;margin-bottom:8px;max-width:88%}
.wa-in{background:#F1F5F9;color:#1E293B;border-top-left-radius:3px}
.wa-out{background:#ECFDF5;color:#064E3B;margin-left:auto;border-top-right-radius:3px;border:1px solid #A7F3D0}
.wa-tag{display:inline-block;padding:3px 8px;border-radius:6px;background:#ECFDF5;color:#047857;font-size:11px;font-weight:700;margin-bottom:8px}
.lp-sec{padding:52px 18px;scroll-margin-top:72px}
.tr-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
@media(max-width:640px){
  .lp-nav-links a.lp-nav-txt{display:none}
  .lp-nav-in{padding:10px 14px;gap:8px}
  .lp-nav-links{gap:8px!important}
  .lp-sec{padding:40px 16px;scroll-margin-top:68px}
  .tr-form-grid{grid-template-columns:1fr}
}
.lp-sec-alt{background:#FFFFFF;border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0}
.feat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:16px;margin-top:24px}
.f-card{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:20px;transition:transform .15s,border-color .15s,box-shadow .15s}
.f-card:hover{transform:translateY(-2px);border-color:#059669;box-shadow:0 12px 26px rgba(5,150,105,.1)}
.f-ico{width:40px;height:40px;border-radius:11px;background:#ECFDF5;color:#047857;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:12px;border:1px solid #A7F3D0}
.ind-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0 22px}
.ind-btn{background:#FFFFFF;color:#1E293B;border:1px solid #CBD5E1;border-radius:99px;padding:9px 16px;font-size:13px;font-weight:700;cursor:pointer;transition:all .15s}
.ind-btn:hover{border-color:#059669;background:#ECFDF5}
.ind-btn.on{background:linear-gradient(135deg,#0F172A,#1E293B);color:#34D399;border-color:#059669;box-shadow:0 6px 16px rgba(15,23,42,.2)}
.ind-card{background:#FFFFFF;border:2px solid #059669;border-radius:20px;padding:26px;display:grid;grid-template-columns:1.25fr 0.9fr;gap:22px;align-items:center;box-shadow:0 14px 36px rgba(5,150,105,.08)}
@media(max-width:800px){.ind-card{grid-template-columns:1fr}}
.adv-li{display:flex;gap:9px;align-items:flex-start;margin:9px 0;font-size:14px;color:#1E293B;line-height:1.48}
.plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:28px;align-items:stretch}
@media(max-width:960px){.plans{grid-template-columns:1fr}}
.p-card{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;padding:22px 22px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .18s,box-shadow .18s;position:relative}
.p-card:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(15,23,42,.08)}
.p-card.pop{background:linear-gradient(180deg,#ECFDF5 0%,#FFFFFF 38%);border:2px solid #059669;box-shadow:0 18px 44px rgba(5,150,105,.14)}
.p-card.pro{background:linear-gradient(165deg,#070B14 0%,#0F172A 60%,#132A2E 100%);border:2px solid #D97706;color:#F8FAFC;box-shadow:0 24px 54px rgba(15,23,42,.28)}
.p-card.pro .muted{color:#CBD5E1!important}
.p-card.pro .p-price{color:#FFFFFF}
.p-card.sel{outline:3px solid rgba(5,150,105,.35)}
.p-price{font-size:34px;font-weight:900;color:#0F172A;margin:10px 0 5px;letter-spacing:-.5px}
.p-sub{font-size:13px;color:#64748B;margin-bottom:13px;padding-bottom:12px;border-bottom:1px solid rgba(148,163,184,.22);line-height:1.4}
.p-card.pro .p-sub{color:#CBD5E1;border-bottom-color:rgba(253,230,138,.18)}
.p-feat{font-size:13px;color:#334155;margin:6.5px 0;display:grid;grid-template-columns:19px 1fr;gap:9px;align-items:start;line-height:1.38}
.p-card.pro .p-feat{color:#E2E8F0}
.p-card.pro .p-feat b{color:#FFFFFF}
.p-chk{width:19px;height:19px;border-radius:99px;background:#DCFCE7;color:#047857;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;font-weight:900;margin-top:1px;border:1px solid #A7F3D0}
.p-card.pro .p-chk{background:rgba(52,211,153,.18);color:#34D399;border-color:rgba(52,211,153,.42)}
.p-addons{margin-top:20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}
.p-addon{border-radius:16px;padding:15px 18px;display:flex;gap:12px;align-items:center;font-size:13px;line-height:1.45;font-weight:600}
.tr-shell{max-width:920px;margin:0 auto;display:grid;grid-template-columns:.85fr 1.15fr;gap:22px;align-items:stretch}
@media(max-width:840px){.tr-shell{grid-template-columns:1fr}}
.tr-side{background:linear-gradient(145deg,#070B14,#0F172A);color:#FFFFFF;border-radius:18px;padding:24px;border:1px solid #059669;display:flex;flex-direction:column;justify-content:space-between}
.tr-sum{background:rgba(255,255,255,.07);border:1px solid rgba(52,211,153,.35);border-radius:12px;padding:14px;margin:14px 0}
.faq-g{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px}
@media(max-width:750px){.faq-g{grid-template-columns:1fr}}
.faq-i{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px}
</style></head>
<body>
<header class="lp-nav">
  <div class="lp-nav-in">
    <div class="lp-brand">
      <div class="lp-logo">DF</div>
      <div><b style="font-size:17px;color:#0B132B">DhanvaFlow</b><div style="font-size:11px;color:#786E58">Built on WhatsApp Cloud API &bull; CRM</div></div>
    </div>
    <div class="lp-nav-links" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
      <a class="lp-nav-txt" href="#features" style="text-decoration:none;color:#334155;font-weight:700;font-size:13px">Features</a>
      <a class="lp-nav-txt" href="#pricing" style="text-decoration:none;color:#334155;font-weight:700;font-size:13px">Pricing</a>
      <a href="#trial" style="text-decoration:none"><button type="button" class="gold sm">Start 7-Day Trial</button></a>
      <button type="button" class="sm sec" onclick="openSignIn()">Client Sign In</button>
    </div>
  </div>
</header>

<section class="lp-hero">
  <div class="lp-in">
    <div class="lp-hero-grid">
      <div>
        <div class="lp-pill">&#9733; Built on WhatsApp Cloud API &bull; E-Commerce &amp; Real Estate &bull; 0% DhanvaFlow Markup</div>
        <h1>Turn Every WhatsApp Chat &amp; Meta Ad Into <span>Confirmed Orders &amp; Site Visits 24/7</span></h1>
        <p>Built for <b>E-Commerce D2C Brands, Real Estate &amp; Builders</b>. Connect directly to <b>your own Meta Business Account</b> to rescue COD/RTO losses, automate 15+ courier updates, qualify property buyers &amp; book site visits — with <b>0% DhanvaFlow markup</b> (Meta fees billed directly by Meta).</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a href="#trial"><button type="button" class="gold" style="padding:14px 24px;font-size:15px">${requireAutoPay ? 'Select Plan &amp; Start 7-Day Trial &rarr;' : 'Book Free 7-Day Trial &rarr;'}</button></a>
          <a href="#pricing"><button type="button" style="background:rgba(255,253,248,.12);border:1px solid rgba(253,230,138,.45);color:#FFFDF7;padding:14px 22px;font-size:15px">View Monthly Plans &darr;</button></a>
        </div>
        <div class="lp-stats">
          <div class="lp-stat"><b>0% Markup</b><span>Meta message charges separate</span></div>
          <div class="lp-stat"><b>10+ Flows</b><span>Industry blueprints ready</span></div>
          <div class="lp-stat"><b>24h Setup</b><span>Live after Meta approval</span></div>
          <div class="lp-stat"><b>100% Yours</b><span>Your Meta App &amp; Data</span></div>
        </div>
      </div>
      <div class="wa-mock">
        <div class="wa-head">
          <div style="display:flex;align-items:center;gap:8px">
            <div style="width:32px;height:32px;border-radius:99px;background:#059669;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px">WA</div>
            <div><b style="font-size:13px">Live Smart Ad Automation</b><div style="font-size:11px;color:#059669;font-weight:700">&#9679; Auto-Triggered via Meta Ad Click</div></div>
          </div>
          <span class="badge b-warn">CTWA Match</span>
        </div>
        <div class="wa-tag">&#128226; Ad Source: D2C Offer &amp; Booking Ad</div>
        <div class="wa-bub wa-in">Hi! I saw your Instagram Ad. Price &amp; booking details please?</div>
        <div class="wa-bub wa-out">&#10024; Welcome! Here are our top plans &amp; instant options:<br><b>1.</b> Browse Catalog &amp; Instant Quote<br><b>2.</b> Book Appointment / Slot<br><b>3.</b> Track Existing Order</div>
        <div style="display:flex;justify-content:space-between;align-items:center;background:#FEF7E5;border:1px solid #FDE68A;border-radius:10px;padding:10px 12px;margin-top:8px;font-size:12px">
          <span><b>Result:</b> Lead captured + Catalog sent in <b>0.8 sec</b></span>
          <span style="color:#059669;font-weight:800;white-space:nowrap">Converted &#10004;</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="features" class="lp-sec lp-sec-alt">
  <div class="lp-in">
    <div style="text-align:center;max-width:720px;margin:0 auto">
      <span class="badge b-warn">BUILT FOR HIGH-ROI GROWTH</span>
      <h2 style="font-size:30px;margin-top:8px">Sell, Book &amp; Support Faster on WhatsApp</h2>
      <p class="muted" style="font-size:14px">Replace scattered spreadsheets and missed DMs with one unified automation engine.</p>
    </div>
    <div class="feat-grid">
      <div class="f-card"><div class="f-ico">&#9889;</div><h3 style="font-size:17px">Meta Ad Click Routing</h3><p class="muted" style="margin:0;line-height:1.55">Running multiple Facebook or Instagram Ads? Each Ad triggers its own tailored WhatsApp flow automatically without requiring customers to type keywords.</p></div>
      <div class="f-card"><div class="f-ico">&#128172;</div><h3 style="font-size:17px">Team Shared Inbox</h3><p class="muted" style="margin:0;line-height:1.55">Manage all customer numbers &amp; voice notes from one dashboard with live status tags, quick templates, internal notes &amp; instant push alerts.</p></div>
      <div class="f-card"><div class="f-ico">&#128722;</div><h3 style="font-size:17px">Mini Store + GST Billing</h3><p class="muted" style="margin:0;line-height:1.55">Share your online storefront inside WhatsApp, capture delivery addresses via WhatsApp Flows, generate GST invoices &amp; print shipping labels.</p></div>
      <div class="f-card"><div class="f-ico">&#128666;</div><h3 style="font-size:17px">1-Click Multi-Courier Hub</h3><p class="muted" style="margin:0;line-height:1.55">Connect Shiprocket, Delhivery, Shadowfax, Blue Dart, DTDC, ST Courier, India Post &amp; 200+ couriers — auto-send live tracking &amp; NDR rescue alerts on WhatsApp.</p></div>
      <div class="f-card"><div class="f-ico">&#129302;</div><h3 style="font-size:17px">24/7 AI Sales Assistant</h3><p class="muted" style="margin:0;line-height:1.55">Train your AI Knowledge Base with your prices, timings &amp; FAQs so leads get accurate answers even at 2 AM.</p></div>
      <div class="f-card"><div class="f-ico">&#128274;</div><h3 style="font-size:17px">Private Data Isolation &amp; 0% Markup</h3><p class="muted" style="margin:0;line-height:1.55">Your business gets a private, isolated workspace and database on your own Meta Cloud API account — 0% DhanvaFlow markup on WhatsApp conversations.</p></div>
    </div>
    <div style="margin-top:26px;background:linear-gradient(135deg,#0F172A,#1E293B);color:#fff;border-radius:18px;padding:22px 24px;border:1px solid #059669;display:grid;grid-template-columns:1.2fr .8fr;gap:18px;align-items:center" id="roiCalcWrap">
      <div>
        <span class="badge" style="background:rgba(52,211,153,.18);color:#34D399">ZERO-MARKUP SAVINGS CALCULATOR</span>
        <h3 style="color:#fff;margin:8px 0 4px;font-size:20px">See How Much You Save Monthly With Direct Meta Billing</h3>
        <p style="color:#CBD5E1;font-size:13px;margin:0 0 12px">Typical API resellers add &#8377;0.15–&#8377;0.25 markup per message. DhanvaFlow charges <b>&#8377;0 extra markup</b>.</p>
        <label style="color:#E2E8F0;margin:0 0 6px;font-size:12px">Monthly WhatsApp Broadcast / Utility Messages: <b id="roiMsgsVal" style="color:#34D399">25,000</b></label>
        <input id="roiMsgs" type="range" min="5000" max="200000" step="5000" value="25000" oninput="calcRoiSave(this.value)" style="accent-color:#10B981;padding:0;border:0;background:transparent">
      </div>
      <div style="background:rgba(255,255,255,.07);border:1px solid rgba(52,211,153,.35);border-radius:14px;padding:16px;text-align:center">
        <div style="font-size:11px;text-transform:uppercase;color:#A7F3D0;font-weight:700;letter-spacing:.5px">Estimated Monthly Markup Saved</div>
        <div id="roiSaveAmt" style="font-size:32px;font-weight:900;color:#34D399;margin:4px 0">&#8377;5,000 / mo</div>
        <div style="font-size:11.5px;color:#CBD5E1">That pays for your entire DhanvaFlow Autopilot suite!</div>
      </div>
    </div>
  </div>
</section>

<section id="industries" style="padding:26px 18px;background:#F1F5F9;border-bottom:1px solid #E2E8F0">
  <div class="lp-in" style="text-align:center">
    <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.7px;color:#047857;margin-bottom:12px">Built for Every Growing Business &bull; Tap Your Industry to Preview Day-1 Flow</div>
    <div id="heroIndPills" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
      <button type="button" class="ind-btn" data-ind="ecommerce" onclick="pickHeroInd('ecommerce')">&#128717;&#65039; E-Commerce &amp; D2C</button>
      <button type="button" class="ind-btn" data-ind="wedding" onclick="pickHeroInd('wedding')">&#128248; Wedding Photography</button>
      <button type="button" class="ind-btn" data-ind="hotel" onclick="pickHeroInd('hotel')">&#127976; Hotels &amp; Resorts</button>
      <button type="button" class="ind-btn" data-ind="clinic" onclick="pickHeroInd('clinic')">&#127973; Clinics &amp; Healthcare</button>
      <button type="button" class="ind-btn" data-ind="coaching" onclick="pickHeroInd('coaching')">&#127891; Coaching &amp; Academies</button>
      <button type="button" class="ind-btn" data-ind="realestate" onclick="pickHeroInd('realestate')">&#127968; Real Estate &amp; Builders</button>
      <button type="button" class="ind-btn" data-ind="restaurant" onclick="pickHeroInd('restaurant')">&#127869;&#65039; Restaurants &amp; Cafes</button>
      <button type="button" class="ind-btn" data-ind="salon" onclick="pickHeroInd('salon')">&#128132; Salons &amp; Bridal</button>
      <button type="button" class="ind-btn" data-ind="frames" onclick="pickHeroInd('frames')">&#128444;&#65039; Photo Frames &amp; Gifts</button>
      <button type="button" class="ind-btn" data-ind="agency" onclick="pickHeroInd('agency')">&#128188; Agencies &amp; Services</button>
    </div>
  </div>
</section>

<section id="pricing" class="lp-sec lp-sec-alt">
  <div class="lp-in">
    <div style="text-align:center;max-width:740px;margin:0 auto">
      <span class="badge b-ok">${requireAutoPay ? 'TRANSPARENT PRICING &bull; 7-DAY AUTOPAY TRIAL' : 'TRANSPARENT PRICING &bull; 7-DAY FREE TRIAL'}</span>
      <h2 style="font-size:30px;margin-top:8px">Simple Monthly &amp; Yearly Plans (Zero Platform Markup)</h2>
      <p class="muted" style="font-size:14px">${requireAutoPay ? 'Pick Monthly or save <b>10% with Yearly</b>, then authorize UPI / Card AutoPay to start your <b>7-Day Trial</b>. <b>Note:</b> Meta WhatsApp conversation fees are billed separately by Meta at actuals (0% DhanvaFlow markup).' : 'Pick Monthly or save <b>10% with Yearly</b> and start your <b>Free 7-Day Trial</b>. <b>Note:</b> Meta WhatsApp conversation charges are separate and paid directly to Meta (0% DhanvaFlow markup).'}</p>
      <div style="display:inline-flex;gap:6px;padding:5px;background:#E2E8F0;border:1px solid #CBD5E1;border-radius:99px;margin-top:14px">
        <button type="button" id="billMoBtn" onclick="setBillingCycle('monthly')" style="border-radius:99px;padding:8px 18px;font-size:13px;background:#0F172A;color:#fff">Monthly</button>
        <button type="button" id="billYrBtn" onclick="setBillingCycle('yearly')" style="border-radius:99px;padding:8px 18px;font-size:13px;background:transparent;color:#334155">Yearly <span style="background:#059669;color:#fff;padding:2px 7px;border-radius:99px;font-size:11px;margin-left:4px">10% OFF</span></button>
      </div>
    </div>
    <div class="plans">
      <div class="p-card" id="pCardStarter">
        <div>
          <span class="badge b-ok">STARTER</span>
          <div class="p-price" id="pPriceStarter">&#8377;999 <span class="muted" style="font-size:14px;font-weight:600">/ month</span></div>
          <div class="p-sub">Solo owner starter pack with 1 number &amp; 1 automated flow.</div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Unlimited</b> Incoming &amp; Outgoing Messages (Zero Markup)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>1 Computer Browser + 1 Mobile</b> Live Inbox</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>1</b> WhatsApp Business Number</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>1 Active Automation Flow</b> (Chosen Industry Loaded Day 1)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span>Approved Templates + Customer CRM, Tags &amp; Quick Replies</span></div>
        </div>
        <button type="button" class="sec" style="margin-top:20px;width:100%" onclick="pickPlanTrial('Starter')">Select Starter &amp; Start Trial &rarr;</button>
      </div>
      <div class="p-card pop sel" id="pCardBusiness">
        <div>
          <span class="badge b-warn">&#9733; MOST POPULAR &bull; BUSINESS</span>
          <div class="p-price" id="pPriceBusiness">&#8377;1,999 <span class="muted" style="font-size:14px;font-weight:600">/ month</span></div>
          <div class="p-sub">Team Inbox, Branded Website, Ad Tracking &amp; GST Billing suite.</div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Unlimited</b> Incoming &amp; Outgoing Messages (Zero Markup)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>3 Team Inbox Seats</b> (Computer or Mobile Combined)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>2</b> WhatsApp Numbers &amp; <b>3</b> Active Automation Flows</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Branded Industry Website</b> + Instant App Lead Alerts</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span>Approved Templates + Customer CRM &amp; Verified Broadcasts</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Meta Ad Click (CTWA) Routing</b> + Live Ads ROI Analytics</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>WhatsApp Address Form</b> + GST Billing &amp; Orders</span></div>
        </div>
        <button type="button" class="gold" style="margin-top:20px;width:100%" onclick="pickPlanTrial('Business')">Select Business &amp; Start Trial &rarr;</button>
      </div>
      <div class="p-card pro" id="pCardAutopilot">
        <div>
          <span class="badge" style="background:rgba(251,191,36,.2);color:#FDE68A;border:1px solid rgba(251,191,36,.45)">&#9889; FULL PRO SUITE &bull; AUTOPILOT</span>
          <div class="p-price" id="pPriceAutopilot">&#8377;3,499 <span class="muted" style="font-size:14px;font-weight:600">/ month</span></div>
          <div class="p-sub">24/7 AI Agent, Multi-Ad Routing, 5 Flows &amp; complete business autopilot.</div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Unlimited</b> Incoming &amp; Outgoing Messages (Zero Markup)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>5 Team Inbox Seats</b> (Computer or Mobile Combined)</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>2</b> WhatsApp Numbers &amp; <b>5</b> Active Automation Flows</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Branded Industry Website</b> + Online Store &amp; GST Billing</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>24/7 AI Knowledge Base Agent</b> — auto-answers FAQs &amp; pricing</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Multi-Ad (CTWA) Campaign Routing</b> — unique bot per Meta Ad</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Smart Wait / Delay Steps &amp; Branch Conditions</b> for follow-ups</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Meta WhatsApp Catalogue &amp; In-Chat Carts</b> — browse &amp; order in chat</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Google Sheets Live Sync &amp; Webhook API</b> — instant CRM lead sync</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Live Meta Ads Spend &amp; Cost-Per-Lead Report</b> — daily analytics</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Manual Follow-up Queue</b> + Opt-in Broadcast &amp; Tag Segments</span></div>
          <div class="p-feat"><i class="p-chk">&#10003;</i><span><b>Priority VIP Support</b> &amp; Custom Flow Optimization</span></div>
        </div>
        <button type="button" class="gold" style="margin-top:20px;width:100%" onclick="pickPlanTrial('Autopilot')">Select Autopilot &amp; Start Trial &rarr;</button>
      </div>
    </div>
    <div class="p-addons">
      <div class="p-addon" style="background:#ECFDF5;border:1px solid #6EE7B7;color:#065F46">
        <div style="font-size:24px;flex:none">&#128230;</div>
        <div><b>For E-Commerce &amp; D2C Brands:</b> A4 / Thermal <b>Shipping Labels (COD/Prepaid) + Automated Courier Tracking</b> ready!</div>
      </div>
      <div class="p-addon" style="background:#FFF7ED;border:1px solid #FDBA74;color:#7C2D12">
        <div style="font-size:24px;flex:none">&#127760;</div>
        <div><b>Optional Add-on — Custom Domain Connect</b> (<code>yourbrand.in</code>): &#8377;1,500 One-Time Setup &bull; <span style="color:#047857;font-weight:800">FREE with any Yearly Plan!</span></div>
      </div>
    </div>
  </div>
</section>

<section id="trial" class="lp-sec">
  <div class="lp-in">
    <div class="tr-shell">
      <div class="tr-side">
        <div>
          <span class="badge" style="background:rgba(245,158,11,.2);color:#FDE68A;border:1px solid rgba(251,191,36,.4)">${requireAutoPay ? 'AUTOPAY PROTECTED TRIAL' : '7-DAY FREE TRIAL • 24H SETUP'}</span>
          <h2 style="color:#FFFDF7;font-size:26px;margin-top:12px">Activate Your 7-Day Trial Today</h2>
          <p style="color:#CBD5E1;font-size:13.5px;line-height:1.6">${requireAutoPay ? 'To prevent spam and reserve your dedicated database slot + 24-hour guided onboarding, select your plan and authorize UPI / Card AutoPay.' : 'Reserve your dedicated database slot + 24-hour guided onboarding. Select your business industry below to preview what is included Day 1.'}</p>
          <div class="tr-sum">
            <div style="font-size:11px;text-transform:uppercase;color:#FDE68A;font-weight:700;letter-spacing:.5px">Your Selected Configuration</div>
            <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:14px"><span>Plan:</span><b id="sumPlan" style="color:#FBBF24">Business</b></div>
            <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px"><span id="sumRateLbl">Monthly Rate:</span><b id="sumFee">&#8377;1,999 / month</b></div>
            <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px"><span>Industry Flow:</span><b id="sumInd" style="color:#FDE68A">Select your industry</b></div>
            <div id="sumIndAdv" style="margin-top:10px;border-top:1px solid rgba(255,255,255,.15);padding-top:10px;font-size:12px;color:#CBD5E1;line-height:1.5">Select your industry in the form to preview the pre-built WhatsApp workflow &amp; advantages included on Day 1.</div>
            <div style="border-top:1px solid rgba(255,255,255,.15);margin-top:10px;padding-top:10px;font-size:12px;color:#A7F3D0">&#10004; 7-Day Trial OR up to 100 Unique Customers &bull; ${requireAutoPay ? 'Cancel Anytime' : 'Full Guided Setup'}</div>
          </div>
        </div>
        <div style="font-size:12px;color:#CBD5E1;line-height:1.5">
          <b>How activation works:</b><br>
          1. Enter business details, select your industry &amp; create login password<br>
          ${requireAutoPay ? '2. Authorize Razorpay UPI / Card AutoPay mandate<br>3. Workspace ready in 24h (live after Meta approval)' : '2. Submit your booking request<br>3. Workspace ready in 24h (live after Meta approval)'}
        </div>
      </div>

      <div class="card">
        <span class="badge b-warn" style="margin-bottom:8px">${requireAutoPay ? 'STEP 1 &amp; 2 &bull; DETAILS + AUTOPAY MANDATE' : '24H WORKSPACE SETUP &bull; TRIAL BOOKING'}</span>
        <h2 style="font-size:22px">${requireAutoPay ? 'Book Plan &amp; Authorize Trial' : 'Book Your 7-Day Free Trial'}</h2>
        ${(requireAutoPay && !hasRazorpay) ? '<div style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;padding:10px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px"><b>Notice:</b> AutoPay gateway keys are not configured in Admin yet — trial booking activates once Admin configures Razorpay Keys or turns AutoPay off.</div>' : ''}
        <div class="tr-form-grid">
          <div><label>Business / Brand Name *</label><input id="trBiz" placeholder="Eg: Apex Studio / Retail"></div>
          <div><label>Your Name *</label><input id="trOwner" placeholder="Eg: Karthik"></div>
          <div><label>WhatsApp Number *</label><input id="trPhone" placeholder="9876543210"></div>
          <div><label>Email Address *</label><input id="trEmail" type="email" placeholder="you@business.com"></div>
          <div><label>Create Login Password (min 6 chars) *</label><input id="trPass" type="password" placeholder="Min 6 characters" autocomplete="new-password"></div>
          <div><label>Your Industry * (Mandatory)</label><select id="trInd" required onchange="onTrialIndChange(this.value)"></select></div>
          <div><label>Billing Cycle *</label><select id="trCycle" onchange="setBillingCycle(this.value)"><option value="monthly" selected>Monthly</option><option value="yearly">Yearly (10% OFF)</option></select></div>
          <div><label>Selected Plan *</label><select id="trPlan" onchange="updateTrialSummary()"><option value="Starter">Starter</option><option value="Business" selected>Business</option><option value="Autopilot">Autopilot</option></select></div>
        </div>
        <label>Anything specific you want automated? (optional)</label>
        <input id="trNotes" placeholder="Eg: Bookings, order tracking, reminders">
        <label style="display:flex;align-items:flex-start;gap:8px;margin-top:10px;font-weight:500;font-size:12px;color:#334155;cursor:pointer">
          <input id="trAgree" type="checkbox" checked style="width:auto;margin-top:2px">
          <span>I agree to the <a href="${base || ''}/terms" target="_blank" style="color:#059669;font-weight:700">Terms &amp; Opt-In Policy</a>, <a href="${base || ''}/privacy" target="_blank" style="color:#059669;font-weight:700">Privacy Policy</a> &amp; <a href="${base || ''}/refund" target="_blank" style="color:#059669;font-weight:700">Refund Policy</a> (broadcasts only to opted-in customers).</span>
        </label>
        <button type="button" id="trBtn" class="gold" style="width:100%;margin-top:12px;padding:14px;font-size:15px" onclick="bookTrial()">${requireAutoPay ? '&#128179; Verify AutoPay &amp; Activate 7-Day Trial &rarr;' : '&#9889; Book Free 7-Day Trial &rarr;'}</button>
        <div style="margin-top:8px;font-size:11.5px;color:#475569;text-align:center;line-height:1.45">
          ${requireAutoPay
            ? '<b>AutoPay Info:</b> 7-Day Trial (or 100 unique customers) &bull; Razorpay UPI/Card mandate authorizes billing from Day 8 &bull; Cancel anytime before Day 7. <b>Meta message charges separate.</b>'
            : '7-Day Trial (or 100 unique customers) &bull; Workspace ready in 24h; live messaging starts after Meta approval. <b>Meta message charges separate.</b>'}
        </div>
        <div id="trMsg" style="margin-top:10px;font-size:13px;font-weight:700"></div>
      </div>
    </div>
  </div>
</section>

<section class="lp-sec lp-sec-alt" style="padding:42px 18px">
  <div class="lp-in" style="max-width:920px">
    <h3 style="text-align:center;font-size:22px;margin-bottom:4px">Frequently Asked Questions</h3>
    <div class="faq-g">
      <div class="faq-i"><b>Do I get full control of my WhatsApp number?</b><div class="muted" style="margin-top:4px">Yes. You connect your own Meta Business Account directly — zero third-party number lock-in and 0% DhanvaFlow markup (Meta conversation charges billed directly by Meta).</div></div>
      <div class="faq-i"><b>Why is AutoPay required for the trial?</b><div class="muted" style="margin-top:4px">Every trial includes a dedicated private database and guided 24-hour workspace setup. AutoPay mandate ensures seamless uninterrupted billing after 7 days (cancel anytime before Day 7).</div></div>
      <div class="faq-i"><b>Can I change my password or plan later?</b><div class="muted" style="margin-top:4px">Yes! Inside your dashboard header you can change your login password anytime and manage your subscription plan.</div></div>
      <div class="faq-i"><b>How fast will my automation go live?</b><div class="muted" style="margin-top:4px">Within 24 hours after onboarding, we load your chosen industry workspace; live WhatsApp messaging starts once your Meta Business Account &amp; number approval completes.</div></div>
    </div>
  </div>
</section>

<footer style="background:#090E1A;color:#94A3B8;padding:28px 18px;text-align:center;font-size:12.5px;border-top:2px solid #059669">
  <div style="margin-bottom:10px"><b style="color:#FDE68A">DhanvaFlow</b> &bull; Built on WhatsApp Cloud API &bull; 0% Platform Message Markup (Meta fees billed separately)</div>
  <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:10px">
    <a href="${base || ''}/privacy" style="color:#CBD5E1;text-decoration:none">Privacy Policy</a>
    <a href="${base || ''}/terms" style="color:#CBD5E1;text-decoration:none">Terms &amp; Opt-In Policy</a>
    <a href="${base || ''}/refund" style="color:#CBD5E1;text-decoration:none">Refund &amp; Cancellation</a>
    <a href="${base || ''}/contact" style="color:#CBD5E1;text-decoration:none">Contact Us</a>
  </div>
  <div>Need help? <button type="button" class="sm" style="background:transparent;border:1px solid #475569;color:#FDE68A;margin-left:8px" onclick="openSignIn()">Client Login</button></div>
</footer>

<div id="loginModal" class="modalBg">
  <div class="card authCard" style="position:relative">
    <button type="button" class="sec sm" style="position:absolute;top:14px;right:14px" onclick="closeSignIn()">Close</button>
    <h2 style="margin-bottom:4px">Sign In</h2>
    <p class="muted" style="margin-bottom:12px">Access your Business WhatsApp CRM dashboard</p>
    <label>Email</label><input id="lgEmail" type="email" placeholder="you@business.com" autocomplete="username">
    <label>Password</label><input id="lgPass" type="password" placeholder="Password" autocomplete="current-password" onkeydown="if(event.key==='Enter')doLogin()">
    <button id="lgBtn" class="gold" style="width:100%;margin-top:14px" onclick="doLogin()">Login to Dashboard</button>
    <div id="err" class="err"></div>
  </div>
</div>

<script>
var BASE=${b};
var PACKS=${packsJson};
var CUR_CYCLE='monthly';
function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function planRate(pl,cy){
  var base=pl==='Starter'?999:(pl==='Autopilot'?3499:1999);
  if(cy==='yearly'){
    var full=base*12;
    var disc=Math.round(full*0.9);
    return {amt:disc,full:full,save:full-disc,unit:'/yr (10% OFF)'};
  }
  return {amt:base,full:base,save:0,unit:'/mo'};
}
function setBillingCycle(cy){
  CUR_CYCLE=(cy==='yearly')?'yearly':'monthly';
  var cs=document.getElementById('trCycle');if(cs)cs.value=CUR_CYCLE;
  var mb=document.getElementById('billMoBtn'),yb=document.getElementById('billYrBtn');
  if(mb&&yb){
    mb.style.background=CUR_CYCLE==='monthly'?'#0B132B':'transparent';
    mb.style.color=CUR_CYCLE==='monthly'?'#fff':'#334155';
    yb.style.background=CUR_CYCLE==='yearly'?'#0B132B':'transparent';
    yb.style.color=CUR_CYCLE==='yearly'?'#fff':'#334155';
  }
  ['Starter','Business','Autopilot'].forEach(function(k){
    var el=document.getElementById('pPrice'+k);if(!el)return;
    var pr=planRate(k,CUR_CYCLE);
    if(CUR_CYCLE==='yearly'){
      el.innerHTML='\\u20B9'+pr.amt.toLocaleString('en-IN')+' <span class="muted" style="font-size:13px;font-weight:700">/ year</span> <span style="display:block;font-size:12px;color:#059669;font-weight:800;margin-top:2px"><s style="color:#94A3B8;font-weight:500">\\u20B9'+pr.full.toLocaleString('en-IN')+'</s> Save \\u20B9'+pr.save.toLocaleString('en-IN')+' (10% OFF)</span>';
    }else{
      el.innerHTML='\\u20B9'+pr.amt.toLocaleString('en-IN')+' <span class="muted" style="font-size:14px;font-weight:600">/ month</span>';
    }
  });
  var tp=document.getElementById('trPlan');
  if(tp){
    Array.prototype.forEach.call(tp.options,function(opt){
      var pr=planRate(opt.value,CUR_CYCLE);
      opt.textContent=opt.value+' — \\u20B9'+pr.amt.toLocaleString('en-IN')+' '+pr.unit;
    });
  }
  updateTrialSummary();
}
function updateTrialSummary(){
  var pl=document.getElementById('trPlan').value||'Business';
  var pr=planRate(pl,CUR_CYCLE);
  var indSel=document.getElementById('trInd');
  var indId=indSel?indSel.value:'';
  var p=indId?PACKS.find(function(x){return x.id===indId}):null;
  if(document.getElementById('sumPlan'))document.getElementById('sumPlan').textContent=pl+' ('+(CUR_CYCLE==='yearly'?'Yearly':'Monthly')+')';
  if(document.getElementById('sumRateLbl'))document.getElementById('sumRateLbl').textContent=CUR_CYCLE==='yearly'?'Yearly Rate (10% OFF):':'Monthly Rate:';
  if(document.getElementById('sumFee'))document.getElementById('sumFee').textContent='\\u20B9'+pr.amt.toLocaleString('en-IN')+' '+(CUR_CYCLE==='yearly'?'/ year':'/ month');
  if(document.getElementById('sumInd'))document.getElementById('sumInd').textContent=p?p.name:'-- Select your industry --';
  var adv=document.getElementById('sumIndAdv');
  if(adv){
    if(p&&p.advantages&&p.advantages.length){
      adv.innerHTML='<b style="color:#FDE68A;display:block;margin-bottom:5px">Ready Day-1 Benefits for '+esc(p.name)+':</b>'+
        p.advantages.slice(0,3).map(function(a){return '<div style="margin:3px 0">&#10004; '+esc(a)+'</div>'}).join('');
    }else{
      adv.textContent='Select your industry in the form to preview the pre-built WhatsApp workflow & advantages included on Day 1.';
    }
  }
  ['Starter','Business','Autopilot'].forEach(function(k){
    var el=document.getElementById('pCard'+k);
    if(el){if(k===pl)el.classList.add('sel');else el.classList.remove('sel');}
  });
}
function onTrialIndChange(id){
  var p=PACKS.find(function(x){return x.id===id});
  if(p&&document.getElementById('trPlan'))document.getElementById('trPlan').value=p.recommended_plan||'Business';
  document.querySelectorAll('#heroIndPills .ind-btn').forEach(function(b){
    if(b.getAttribute('data-ind')===id)b.classList.add('on');else b.classList.remove('on');
  });
  updateTrialSummary();
}
function pickHeroInd(id){
  var sel=document.getElementById('trInd');
  if(sel)sel.value=id;
  onTrialIndChange(id);
  var tr=document.getElementById('trial');
  if(tr)tr.scrollIntoView({behavior:'smooth'});
}
function pickPlanTrial(plan){
  document.getElementById('trPlan').value=plan;
  updateTrialSummary();
  document.getElementById('trial').scrollIntoView({behavior:'smooth'});
}
function initLanding(){
  var sel=document.getElementById('trInd');
  if(sel)sel.innerHTML='<option value="">-- Select Your Industry * --</option>'+PACKS.map(function(p){return '<option value="'+p.id+'">'+esc(p.icon)+' '+esc(p.name)+'</option>'}).join('');
  try{
    var qInd=(new URLSearchParams(location.search)).get('industry')||'';
    if(qInd&&sel&&PACKS.some(function(x){return x.id===qInd})){
      sel.value=qInd;
      onTrialIndChange(qInd);
    }
  }catch(e){}
  setBillingCycle('monthly');
}
async function bookTrial(){
  var msg=document.getElementById('trMsg'),btn=document.getElementById('trBtn');
  var biz=document.getElementById('trBiz').value.trim();
  var owner=document.getElementById('trOwner').value.trim();
  var phone=document.getElementById('trPhone').value.trim();
  var email=document.getElementById('trEmail').value.trim();
  var pass=document.getElementById('trPass').value;
  var ind=document.getElementById('trInd').value;
  var plan=document.getElementById('trPlan').value;
  var cycle=(document.getElementById('trCycle')&&document.getElementById('trCycle').value)||CUR_CYCLE||'monthly';
  var notes=document.getElementById('trNotes').value.trim();
  var ag=document.getElementById('trAgree');
  if(!biz||!phone||!email){msg.style.color='#B91C1C';msg.textContent='Please enter Business Name, WhatsApp Number & Email.';return;}
  if(!ind){msg.style.color='#B91C1C';msg.textContent='Please select your Business Industry (mandatory).';document.getElementById('trInd').focus();return;}
  if(pass.length<6){msg.style.color='#B91C1C';msg.textContent='Please create a login password (minimum 6 characters).';return;}
  if(ag&&!ag.checked){msg.style.color='#B91C1C';msg.textContent='Please agree to the Terms, Privacy Policy & Opt-In Messaging Policy to continue.';return;}
  msg.style.color='#475569';msg.textContent='Processing '+plan+' ('+cycle+') booking...';btn.disabled=true;
  try{
    var r=await fetch(BASE+'/api/public/trial/start',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
      business_name:biz,owner_name:owner,phone:phone,email:email,password:pass,industry:ind,plan_name:plan,billing_cycle:cycle,notes:notes
    })});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok)throw new Error(d.error||'Could not submit trial');
    if(d.skip_autopay){
      msg.style.color='#059669';
      msg.textContent='Trial Booked! Our team will activate your CRM & industry flow within 24 hours. Use your Email & Password to Sign In.';
      document.getElementById('trBiz').value='';document.getElementById('trOwner').value='';document.getElementById('trPhone').value='';document.getElementById('trEmail').value='';document.getElementById('trPass').value='';document.getElementById('trNotes').value='';
      btn.disabled=false;return;
    }
    if(typeof Razorpay!=='undefined'&&d.key_id&&d.subscription_id){
      msg.style.color='#92400E';msg.textContent='Opening Razorpay AutoPay Checkout... Complete mandate to confirm trial.';
      var rz=new Razorpay({
        key:d.key_id,
        subscription_id:d.subscription_id,
        name:'DhanvaFlow',
        description:d.plan_name+' Plan (7-Day Trial + Rs '+d.monthly_fee+'/mo AutoPay)',
        prefill:{name:owner||biz,email:email,contact:phone},
        theme:{color:'#D97706'},
        handler:async function(resp){
          msg.style.color='#475569';msg.textContent='Verifying AutoPay authorization...';
          var vr=await fetch(BASE+'/api/public/trial/verify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
            trial_id:d.trial_id,
            razorpay_payment_id:resp.razorpay_payment_id,
            razorpay_subscription_id:resp.razorpay_subscription_id,
            razorpay_signature:resp.razorpay_signature
          })});
          var vd=await vr.json().catch(function(){return {}});
          if(vr.ok&&vd.ok){
            msg.style.color='#059669';
            msg.textContent='AutoPay Verified & Trial Activated! Our team will launch your CRM & industry flow within 24 hours. Use your Email & Password to Sign In.';
            document.getElementById('trBiz').value='';document.getElementById('trOwner').value='';document.getElementById('trPhone').value='';document.getElementById('trEmail').value='';document.getElementById('trPass').value='';document.getElementById('trNotes').value='';
          }else{
            msg.style.color='#B91C1C';msg.textContent=vd.error||'AutoPay verification pending.';
          }
          btn.disabled=false;
        },
        modal:{ondismiss:function(){msg.style.color='#B91C1C';msg.textContent='AutoPay cancelled — trial is allowed only after AutoPay authorization.';btn.disabled=false;}}
      });
      rz.open();
      return;
    }else if(d.short_url){
      location.href=d.short_url;return;
    }else{
      throw new Error('AutoPay checkout unavailable right now.');
    }
  }catch(e){msg.style.color='#B91C1C';msg.textContent=e.message||'Error'}
  btn.disabled=false;
}
function openSignIn(){document.getElementById('loginModal').style.display='flex';setTimeout(function(){document.getElementById('lgEmail').focus()},50)}
function closeSignIn(){document.getElementById('loginModal').style.display='none'}
function getDevId(){
  try{
    var k='pv_dev_id',v=localStorage.getItem(k);
    if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random());localStorage.setItem(k,v);}
    return v;
  }catch(e){return '';}
}
async function doLogin(){
  var e=document.getElementById('err'),btn=document.getElementById('lgBtn');
  e.textContent='';if(btn)btn.disabled=true;
  try{
    var r=await fetch(BASE+'/api/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:document.getElementById('lgEmail').value,password:document.getElementById('lgPass').value,device_id:getDevId()}),credentials:'same-origin'});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok){e.textContent=d.error||'Invalid credentials';if(btn)btn.disabled=false;return}
    location.href=BASE||'/';
  }catch(x){e.textContent='Could not reach server';if(btn)btn.disabled=false}
}
function calcRoiSave(v){
  var n=Number(v)||25000;
  var mv=document.getElementById('roiMsgsVal'),sa=document.getElementById('roiSaveAmt');
  if(mv)mv.textContent=n.toLocaleString('en-IN');
  if(sa)sa.textContent='\u20B9'+Math.round(n*0.20).toLocaleString('en-IN')+' / mo';
}
initLanding();
</script></body></html>`;
}

export function renderLegalHtml(base, kind) {
  const b = String(base || "");
  const titles = {
    privacy: "Privacy Policy",
    terms: "Terms of Service & Opt-In Policy",
    refund: "Refund & AutoPay Cancellation Policy",
    contact: "Contact & Business Details",
    deletion: "User Data Deletion Instructions"
  };
  const title = titles[kind] || titles.privacy;
  const bodies = {
    privacy: `
      <h3>1. Data Architecture &amp; Tenant Isolation</h3>
      <p>DhanvaFlow stores each customer workspace in an isolated database and separate media storage folder (<code>tenants/&lt;your-slug&gt;/</code>). Customer WhatsApp messages, contacts, orders, and media files are never shared across businesses.</p>
      <h3>2. Security &amp; Credentials</h3>
      <p>Account passwords are never stored in plain text — all passwords are protected using salted PBKDF2-HMAC-SHA256 (100,000 iterations). Meta WhatsApp Cloud API webhooks are verified per business using HMAC SHA-256 (<code>X-Hub-Signature-256</code>).</p>
      <h3>3. WhatsApp Cloud API &amp; Customer Data</h3>
      <p>You connect your own Meta Business Account directly. DhanvaFlow acts strictly as your automation and CRM software processor.</p>
      <h3>4. Contact &amp; Deletion Requests</h3>
      <p>To export or permanently delete your workspace data, email <a href="mailto:priyavisuals2015@gmail.com">priyavisuals2015@gmail.com</a> or WhatsApp +91 7010379909.</p>`,
    terms: `
      <h3>1. Platform Scope</h3>
      <p>DhanvaFlow is a WhatsApp Automation &amp; CRM software platform built on the Meta WhatsApp Cloud API. Subscription fees cover software access, workflows, website hosting, and CRM features.</p>
      <h3>2. Separate Meta Conversation Charges</h3>
      <p>DhanvaFlow adds <b>0% markup</b> on WhatsApp messages. All Meta WhatsApp Business API conversation fees (Marketing, Utility, Authentication, Service) are billed directly by Meta to the client's Meta Business account.</p>
      <h3>3. Mandatory Opt-In &amp; Anti-Spam Policy</h3>
      <p>By using DhanvaFlow, you agree to send broadcasts and promotional templates <b>only to customers who have provided explicit opt-in consent</b> and to honor <code>STOP</code> / opt-out requests immediately. Accounts triggering high block rates or spam violations may be suspended to protect platform reputation.</p>
      <h3>4. Onboarding &amp; Go-Live Timeline</h3>
      <p>Your workspace and industry workflows are configured within 24 hours of onboarding. Live WhatsApp messaging begins once your Meta Business Verification, display name, and templates receive approval from Meta.</p>`,
    refund: `
      <h3>1. 7-Day Trial (or 100 Unique Customers)</h3>
      <p>Every trial includes up to 7 days or 100 unique incoming customers (whichever comes first). When Razorpay UPI / Card AutoPay is authorized during trial signup, recurring subscription charges begin only after the 7-day trial ends.</p>
      <h3>2. Easy Cancellation Anytime</h3>
      <p>You may cancel your AutoPay subscription mandate anytime before Day 7 from your DhanvaFlow Dashboard or Razorpay UPI App with zero cancellation penalty.</p>
      <h3>3. Subscription Renewals &amp; Refunds</h3>
      <p>Because each client account reserves dedicated database infrastructure and onboarding effort, subscription charges once renewed are non-refundable for the ongoing billing cycle, unless an erroneous duplicate debit occurred due to a gateway fault (resolved within 5–7 business days).</p>`,
    contact: `
      <h3>DhanvaFlow Support &amp; Business Desk</h3>
      <p><b>Brand:</b> DhanvaFlow (WhatsApp Automation &amp; CRM Suite)<br>
      <b>GSTIN:</b> 33BQHPL4753K1ZL<br>
      <b>Support Email:</b> <a href="mailto:priyavisuals2015@gmail.com">priyavisuals2015@gmail.com</a><br>
      <b>WhatsApp Support:</b> <a href="https://wa.me/917010379909" target="_blank">+91 70103 79909</a><br>
      <b>Support Hours:</b> Monday – Saturday, 9:30 AM – 7:30 PM IST</p>
      <p>Need onboarding help, custom courier webhook setup, or extra team inbox seats? Reach out on WhatsApp for priority assistance.</p>`,
    deletion: `
      <h3>1. How to Delete Your DhanvaFlow &amp; WhatsApp Data</h3>
      <p>DhanvaFlow allows any client or WhatsApp user connected via Meta Embedded Signup or Tech Provider onboarding to request complete deletion of workspace data, contacts, messages, templates, and media.</p>
      <h3>2. Self-Service Removal</h3>
      <p>1) Inside your DhanvaFlow account, go to <b>Numbers</b> and click <b>Remove</b> to disconnect your WhatsApp Business number and revoke stored tokens.<br>
      2) You may also revoke app access anytime from your <b>Facebook Business Settings &rarr; Business Integrations / WhatsApp Accounts</b>.</p>
      <h3>3. Full Workspace Purge Request</h3>
      <p>To permanently delete your tenant database and R2 media folder, email <a href="mailto:priyavisuals2015@gmail.com">priyavisuals2015@gmail.com</a> or message <a href="https://wa.me/917010379909" target="_blank">+91 70103 79909</a> with your registered email and business slug. Requests are fulfilled within 48 hours.</p>`
  };
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} — DhanvaFlow</title>
<style>${SHARED_CSS}</style></head>
<body>
<div style="background:#0F172A;color:#fff;padding:16px 20px;border-bottom:2px solid #059669">
  <div class="wrap" style="padding:0;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
    <a href="${b || '/'}" style="color:#fff;text-decoration:none;font-weight:900;font-size:18px">DhanvaFlow</a>
    <div style="display:flex;gap:14px;font-size:13px;flex-wrap:wrap">
      <a href="${b}/privacy" style="color:#CBD5E1;text-decoration:none">Privacy</a>
      <a href="${b}/terms" style="color:#CBD5E1;text-decoration:none">Terms &amp; Opt-In</a>
      <a href="${b}/refund" style="color:#CBD5E1;text-decoration:none">Refunds</a>
      <a href="${b}/contact" style="color:#CBD5E1;text-decoration:none">Contact</a>
      <a href="${b || '/'}" style="color:#34D399;text-decoration:none;font-weight:700">&larr; Back Home</a>
    </div>
  </div>
</div>
<div class="wrap" style="max-width:860px;padding-top:28px;padding-bottom:44px">
  <div class="card" style="line-height:1.7">
    <span class="badge b-ok">DHANVAFLOW COMPLIANCE &amp; LEGAL</span>
    <h1 style="margin-top:8px;font-size:26px">${title}</h1>
    <div class="muted" style="margin-bottom:18px">Built on WhatsApp Cloud API &bull; Effective Date: December 2026</div>
    ${bodies[kind] || bodies.privacy}
  </div>
</div>
</body></html>`;
}

export function renderLockedHtml(base, tenant, user, hasRazorpay) {
  const b = JSON.stringify(base || "");
  const fee = Number((tenant && tenant.monthly_fee) || 0);
  const exp = tenant && tenant.expires_at ? new Date(Number(tenant.expires_at) * 1000).toLocaleDateString("en-IN") : "Expired";
  const reason = String((tenant && tenant.status) || "") === "suspended" ? "Account is currently paused / locked by Admin." : ("Subscription expired on " + exp + ".");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Subscription Required</title>
<style>${SHARED_CSS}</style>
${hasRazorpay ? '<script src="https://checkout.razorpay.com/v1/checkout.js"></script>' : ''}
</head>
<body><div class="authWrap"><div class="card authCard" style="max-width:480px;text-align:center">
  <div style="font-size:42px;margin-bottom:8px">&#128274;</div>
  <h2>Subscription Renewal Required</h2>
  <p class="muted" style="font-size:14px"><b>${escHtml(tenant.business_name)}</b> (${escHtml(user.email)})</p>
  <div style="background:#fef2f2;border:1px solid #fecaca;color:#991b1b;padding:12px;border-radius:10px;font-size:13px;margin:12px 0">${escHtml(reason)}</div>
  ${fee > 0 ? `<div style="font-size:20px;font-weight:800;color:#14213d;margin:10px 0">Monthly Plan: &#8377;${fee}/month</div>` : ''}
  ${hasRazorpay ? `<button class="gold" style="width:100%;margin-top:8px" onclick="startAutoPay()">&#128179; Setup UPI AutoPay / Renew Now</button>` : `<p class="muted">Please contact DhanvaFlow Support (+91 63851 41101) to renew &amp; unlock your account.</p>`}
  <div id="payMsg" class="err"></div>
  <div style="margin-top:16px"><button class="sec sm" onclick="doLogout()">Logout</button></div>
</div></div>
<script>
var BASE=${b};
async function startAutoPay(){
  var m=document.getElementById('payMsg');m.className='muted';m.textContent='Creating AutoPay mandate...';
  try{
    var r=await fetch(BASE+'/api/sub/create',{method:'POST',headers:{'content-type':'application/json'},body:'{}',credentials:'same-origin'});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok)throw new Error(d.error||'Could not start payment');
    if(typeof Razorpay!=='undefined'&&d.key_id&&d.subscription_id){
      var rz=new Razorpay({
        key:d.key_id,
        subscription_id:d.subscription_id,
        name:'DhanvaFlow',
        description:(d.plan_name||'WhatsApp CRM')+' AutoPay',
        handler:async function(resp){
          m.textContent='Verifying payment...';
          var vr=await fetch(BASE+'/api/sub/verify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(resp),credentials:'same-origin'});
          var vd=await vr.json().catch(function(){return {}});
          if(vr.ok&&vd.ok){location.reload()}else{m.className='err';m.textContent=vd.error||'Verification pending'}
        }
      });
      rz.open();
      m.textContent='';
    }else if(d.short_url){
      location.href=d.short_url;
    }else{throw new Error('AutoPay link unavailable')}
  }catch(e){m.className='err';m.textContent=e.message||'Failed'}
}
async function doLogout(){
  await fetch(BASE+'/api/auth/logout',{method:'POST',credentials:'same-origin'}).catch(function(){});
  location.href=BASE||'/';
}
</script></body></html>`;
}

export function renderMasterHtml(base, adminUser, packsSummary = []) {
  const b = JSON.stringify(base || "");
  const tabsJson = JSON.stringify(ALL_TABS);
  const packsJson = JSON.stringify(packsSummary || []);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DhanvaFlow Master Control</title>
<style>${SHARED_CSS}</style></head>
<body><div class="wrap">
  <div class="topBar">
    <div>
      <h2>&#128081; Master SaaS Control Panel</h2>
      <div style="font-size:12px;color:#cbd5e1">Signed in as ${escHtml(adminUser.email)} &bull; Portal: <code id="baseTxt"></code></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <button type="button" id="apGateBtn" class="sm sec" onclick="toggleAutoPayGate()">Trial AutoPay: ...</button>
      <button class="gold" onclick="openClientModal(0)">+ Add New Client</button>
      <button class="sec" onclick="showTab('clients')">Clients</button>
      <button class="sec" onclick="showTab('trials')">&#128276; Trial Bookings <span id="trCntBadge"></span></button>
      <button class="sec" onclick="showTab('autopay')">AutoPay &amp; Payments</button>
      <button class="sec" onclick="doLogout()">Logout</button>
    </div>
  </div>

  <div class="grid4" id="statsRow"></div>

  <div id="clientsView" class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
      <h3 style="margin:0">Clients &amp; Feature Controls</h3>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <input id="qClients" type="search" name="q_clients_filter" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" placeholder="Search business, slug, mobile or email" style="max-width:260px" oninput="window.__qClientsTyped=true;renderClients()">
        <button type="button" class="sec sm" onclick="var q=document.getElementById('qClients');if(q){q.value=''}window.__qClientsTyped=false;renderClients()">Clear</button>
      </div>
    </div>
    <div style="overflow-x:auto"><table id="clientsTbl"></table></div>
  </div>

  <div id="trialsView" class="card" style="display:none">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <h3 style="margin:0">&#128276; Free Trial Requests (1-Day Setup Queue)</h3>
      <button type="button" id="apGateBtnTr" class="sm sec" onclick="toggleAutoPayGate()">Trial AutoPay: ...</button>
    </div>
    <p class="muted" style="margin-bottom:12px">Click <b>1-Click Create Client</b> to pre-fill all details, tabs &amp; industry flow automatically.</p>
    <div style="overflow-x:auto"><table id="trialsTbl"></table></div>
  </div>

  <div id="autopayView" class="card" style="display:none">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
      <h3 style="margin:0">&#128179; UPI AutoPay Gateway Settings (Razorpay Subscriptions)</h3>
      <button type="button" id="apGateBtnSet" class="sm sec" onclick="toggleAutoPayGate()">Trial AutoPay: ...</button>
    </div>
    <p class="muted">Set your Razorpay Webhook URL in Razorpay Dashboard to: <code id="rzWhUrl"></code> (events: <code>subscription.activated</code>, <code>subscription.charged</code>, <code>subscription.halted</code>, <code>subscription.cancelled</code>).</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:10px">
      <div><label>Razorpay Key ID</label><input id="rzKeyId" placeholder="rzp_live_..."></div>
      <div><label>Razorpay Key Secret</label><input id="rzKeySec" type="password" placeholder="Leave blank to keep existing"></div>
      <div><label>Razorpay Webhook Secret</label><input id="rzWhSec" type="password" placeholder="Leave blank to keep existing"></div>
      <div><label>Seller GSTIN</label><input id="rzGstin" value="33BQHPL4753K1ZL"></div>
    </div>
    <div style="margin-top:12px;display:flex;gap:10px;align-items:center"><button onclick="saveAutoPay()">Save Gateway Settings</button><span id="apMsg" class="muted"></span></div>

    <div style="margin-top:22px;padding:16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0">&#128242; Mobile Android App (.APK) &amp; Firebase Push (FCM)</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <span id="fcmStatusBadge" class="badge b-warn">FCM Checking...</span>
          <span id="apkStatusBadge" class="badge b-warn">APK Checking...</span>
        </div>
      </div>
      <p class="muted" style="margin-top:0">1) Paste your Firebase Service Account JSON (project <code>pv-frames</code>) so ALL client phones get instant Android OS notifications even when closed.<br>2) Upload <code>DhanvaFlow.apk</code> so Trial &amp; Paid clients see <b>Download Android App (.APK)</b> right after Sign In.</p>
      <label>Firebase Service Account JSON (<code>FCM_SERVICE_ACCOUNT</code>)</label>
      <textarea id="rzFcmSa" rows="3" placeholder='{"type":"service_account","project_id":"pv-frames",...} (leave blank to keep existing)'></textarea>
      <div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button type="button" onclick="saveAutoPay()">Save Firebase Push Key</button>
      </div>
      <hr style="margin:14px 0;border:0;border-top:1px solid #cbd5e1">
      <label>Upload Branded Android App File (<code>DhanvaFlow.apk</code>)</label>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:4px">
        <input type="file" id="apkFile" accept=".apk,application/vnd.android.package-archive" style="max-width:340px">
        <button type="button" class="gold" id="apkUpBtn" onclick="uploadMasterApk()">Upload APK to Server</button>
        <span id="apkUpMsg" class="muted" style="font-size:12px"></span>
      </div>
    </div>

    <div style="margin-top:22px;padding:16px;background:#f0fdf4;border:1px solid #86efac;border-radius:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0">&#129309; Meta Tech Provider &amp; Coexistence Setup (WhatsApp Cloud API)</h3>
        <span id="tpStatusBadge" class="badge b-warn">Not Configured</span>
      </div>
      <p class="muted" style="margin-top:0">Configure ONE Master Meta Developer App (Business Type &rarr; WhatsApp &rarr; Tech Provider Onboarding) so ALL DhanvaFlow clients can connect their WhatsApp Business Mobile App (<b>Coexistence</b>) or API numbers in 1 click.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
        <div><label>Master Meta App ID</label><input id="tpAppId" placeholder="123456789012345"></div>
        <div><label>Master Meta App Secret</label><input id="tpAppSec" type="password" placeholder="Leave blank to keep existing"></div>
        <div><label>Embedded Signup Config ID</label><input id="tpConfigId" placeholder="WhatsApp Embedded Signup Config ID"></div>
        <div><label>Tech Provider Verify Token</label><input id="tpVerifyTok" placeholder="dhanvaflow_meta_verify"></div>
      </div>
      <div style="margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button type="button" class="gold" onclick="saveMasterMeta()">Save Tech Provider Meta App</button>
        <button type="button" class="sec" onclick="copyAppReviewNotes()">Copy App Review Notes</button>
        <span id="tpMsg" class="muted" style="font-size:12px"></span>
      </div>
      <div style="margin-top:12px;padding:10px;background:#fff;border:1px solid #bbf7d0;border-radius:10px;font-size:12px;line-height:1.7">
        <b>URLs to Paste in Meta App Dashboard (<code>developers.facebook.com</code>):</b><br>
        &bull; <b>Tech Provider Webhook URL:</b> <code id="tpWhUrl"></code> <span class="muted">(Subscribe: <code>messages</code>, <code>smb_message_echoes</code>, <code>history</code>, <code>smb_app_state_sync</code>, <code>account_update</code>)</span><br>
        &bull; <b>Data Deletion Callback / URL:</b> <code id="tpDelUrl"></code><br>
        &bull; <b>Privacy Policy URL:</b> <code id="tpPrivUrl"></code> &nbsp;|&nbsp; <b>Terms URL:</b> <code id="tpTermsUrl"></code>
      </div>
    </div>

    <h3 style="margin-top:22px">Recent AutoPay / Payment Logs</h3>
    <div style="overflow-x:auto"><table id="payTbl"></table></div>
  </div>
</div>

<div id="cModal" class="modalBg">
  <div class="modalCard">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <h3 id="cmTitle" style="margin:0">Add Client</h3>
      <button class="sec sm" onclick="closeClientModal()">Close</button>
    </div>
    <input type="hidden" id="cmId" value="0">
    <input type="hidden" id="cmTrialId" value="0">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
      <div><label>Business / Shop Name *</label><input id="cmBiz" placeholder="Eg: Sri Balaji Sarees"></div>
      <div><label>Owner Name</label><input id="cmOwner" placeholder="Eg: Karthik"></div>
      <div><label>Slug (no spaces, for Webhook) *</label><input id="cmSlug" placeholder="balaji"></div>
      <div><label>Mobile Number</label><input id="cmPhone" placeholder="9876543210"></div>
      <div><label>Login Email *</label><input id="cmEmail" name="cm_client_email" type="email" autocomplete="off" placeholder="balaji@shop.com"></div>
      <div><label>Login Password <span id="cmPassHint" class="muted">(min 6 chars)</span></label><input id="cmPass" name="cm_client_pass" type="text" autocomplete="new-password" placeholder="Set / Reset password"></div>
      <div><label>Plan Name</label><input id="cmPlan" value="Starter"></div>
      <div><label>Billing Cycle</label><select id="cmCycle"><option value="monthly">Monthly</option><option value="yearly">Yearly (10% OFF)</option></select></div>
      <div><label>Fee (Rs, Monthly / Yearly)</label><input id="cmFee" type="number" min="0" value="999"></div>
      <div><label>Status</label><select id="cmStatus"><option value="active">Active</option><option value="trial">Trial</option><option value="suspended">Locked / Suspended</option></select></div>
      <div><label>Trial Customer Limit</label><input id="cmTrialLimit" type="number" min="1" value="100"></div>
      <div><label>Expires On</label><input id="cmExp" type="date"></div>
      <div><label>Website Industry Theme</label><select id="cmIndustry"></select></div>
      <div><label>Custom Domain (optional)</label><input id="cmCustomDom" placeholder="Eg: royallens.in or book.studio.com"></div>
      <div><label>Extra Team Seats (+Rs 200/seat)</label><input id="cmExtraSeats" type="number" min="0" max="50" value="0"></div>
    </div>
    <div id="cmPackWrap" style="margin-top:10px">
      <label>Auto-Install Ready Industry Flow (optional, on create)</label>
      <select id="cmPack" onchange="onCmPackPick(this.value)"><option value="">-- None (blank workspace) --</option></select>
    </div>
    <div style="margin-top:10px;padding:10px;background:#fefce8;border:1px solid #fde68a;border-radius:10px">
      <b style="font-size:12px">Allowed Industry Flows for This Client (Master Control)</b>
      <div class="muted" style="margin-bottom:6px">Client's Automations page only shows checked industry packs. Uncheck all to hide Ready Industry Flows button.</div>
      <div class="tabGrid" id="cmAllowedPacks"></div>
    </div>
    <div style="margin-top:12px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px">
      <b style="font-size:12px">Client Meta App / Webhook Verification (Optional — Client owns their Meta App)</b>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px">
        <div><label style="margin-top:0">Webhook Verify Token</label><input id="cmMetaVT" placeholder="Auto-generated if empty"></div>
        <div><label style="margin-top:0">Meta App Secret (optional)</label><input id="cmMetaSec" placeholder="From Client's Meta App Dashboard"></div>
      </div>
    </div>
    <div style="margin-top:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <b style="font-size:13px">Sidebar Tabs Allowed for This Client (ON / OFF)</b>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="sec sm" onclick="applyPreset('starter')">&#128994; Starter (&#8377;999)</button>
          <button type="button" class="sec sm" onclick="applyPreset('business')">&#128992; Business (&#8377;1,999)</button>
          <button type="button" class="sec sm" onclick="applyPreset('autopilot')">&#128995; Autopilot (&#8377;3,499)</button>
          <button type="button" class="sec sm" onclick="toggleFrameTools()">&#128444; + Frame Tools</button>
        </div>
      </div>
      <div class="tabGrid" id="cmTabs"></div>
    </div>
    <div id="cmErr" class="err"></div>
    <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">
      <button class="sec" onclick="closeClientModal()">Cancel</button>
      <button id="cmSaveBtn" onclick="saveClient()">Save Client</button>
    </div>
  </div>
</div>

<script>
var BASE=${b};
var ALL_TABS=${tabsJson};
var PACKS=${packsJson};
var DATA={tenants:[],payments:[],trials:[],slots:[],autopay:{}};
document.getElementById('baseTxt').textContent=location.origin+(BASE||'/');
document.getElementById('rzWhUrl').textContent=location.origin+BASE+'/api/razorpay/webhook';
if(document.getElementById('tpWhUrl'))document.getElementById('tpWhUrl').textContent=location.origin+BASE+'/wh';
if(document.getElementById('tpDelUrl'))document.getElementById('tpDelUrl').textContent=location.origin+BASE+'/data-deletion';
if(document.getElementById('tpPrivUrl'))document.getElementById('tpPrivUrl').textContent=location.origin+BASE+'/privacy';
if(document.getElementById('tpTermsUrl'))document.getElementById('tpTermsUrl').textContent=location.origin+BASE+'/terms';
document.getElementById('cmPack').innerHTML='<option value="">-- None (blank workspace) --</option>'+PACKS.map(function(p){return '<option value="'+p.id+'">'+p.icon+' '+p.name+'</option>'}).join('');
document.getElementById('cmIndustry').innerHTML='<option value="">-- Auto from Pack --</option>'+PACKS.map(function(p){return '<option value="'+p.id+'">'+p.icon+' '+p.name+'</option>'}).join('');

function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function showTab(t){
  document.getElementById('clientsView').style.display=t==='clients'?'block':'none';
  document.getElementById('trialsView').style.display=t==='trials'?'block':'none';
  document.getElementById('autopayView').style.display=t==='autopay'?'block':'none';
}
async function api(p,o){
  o=o||{};
  var r=await fetch(BASE+'/api'+p,{method:o.method||'GET',headers:{'content-type':'application/json'},body:o.body,credentials:'same-origin'});
  if(r.status===401){location.href=BASE||'/';throw new Error('Unauthorized')}
  var d=await r.json().catch(function(){return {}});
  if(!r.ok)throw new Error(d.error||'Request failed');
  return d;
}
async function loadAll(){
  DATA=await api('/master/overview');
  renderStats();
  renderClients();
  renderTrials();
  renderAutoPay();
}
function isExpired(t){return t.expires_at&&Number(t.expires_at)<Math.floor(Date.now()/1000)}
function renderStats(){
  var ts=DATA.tenants||[];
  var act=ts.filter(function(x){return x.status==='active'&&!isExpired(x)}).length;
  var lck=ts.length-act;
  var mrr=ts.filter(function(x){return x.status==='active'}).reduce(function(s,x){return s+Number(x.monthly_fee||0)},0);
  var freeSlots=(DATA.slots||[]).filter(function(s){return !s.used}).length;
  var pendTr=(DATA.trials||[]).filter(function(x){return x.status==='pending'}).length;
  var spamCnt=ts.filter(function(x){return x.health&&x.health.spam_risk}).length;
  document.getElementById('trCntBadge').textContent=pendTr?('('+pendTr+')'):'';
  document.getElementById('statsRow').innerHTML=
    '<div class="stat"><div class="muted">Total Clients</div><div class="v">'+ts.length+' <span class="muted" style="font-size:13px">('+freeSlots+' DB free)</span></div></div>'+
    '<div class="stat"><div class="muted">Active / Live</div><div class="v" style="color:#15803d">'+act+'</div></div>'+
    '<div class="stat"><div class="muted">Trial Leads / Locked</div><div class="v"><span style="color:#d97706">'+pendTr+'</span> / <span style="color:#b91c1c">'+lck+'</span></div></div>'+
    '<div class="stat"><div class="muted">Monthly Value / Spam Watch</div><div class="v">&#8377;'+mrr.toLocaleString('en-IN')+(spamCnt?(' <span class="badge b-bad">&#9888;&#65039; '+spamCnt+' SPAM</span>'):' <span class="badge b-ok">Clean</span>')+'</div></div>';
}
function renderClients(){
  var qEl=document.getElementById('qClients');
  if(qEl&&!window.__qClientsTyped&&qEl.value)qEl.value='';
  var q=(window.__qClientsTyped&&qEl?qEl.value:'').trim().toLowerCase();
  var list=(DATA.tenants||[]).filter(function(t){
    return !q||[t.business_name,t.owner_name,t.slug,t.email,t.phone].join(' ').toLowerCase().indexOf(q)>=0;
  });
  var h='<tr><th>Business &amp; Login</th><th>Webhook &amp; Website</th><th>Plan &amp; Expiry</th><th>Broadcast / Health</th><th>Status</th><th>Active Tabs</th><th>Actions</th></tr>';
  if(!list.length)h+='<tr><td colspan="7" class="muted">No clients added yet. Click "+ Add New Client" above!</td></tr>';
  list.forEach(function(t){
    var exp=isExpired(t);
    var stBadge=t.status==='suspended'?'<span class="badge b-bad">LOCKED</span>':(exp?'<span class="badge b-warn">EXPIRED</span>':'<span class="badge b-ok">'+esc(t.status.toUpperCase())+'</span>');
    var expStr=t.expires_at?new Date(Number(t.expires_at)*1000).toLocaleDateString('en-IN'):'Unlimited';
    var tabsObj={};try{tabsObj=JSON.parse(t.enabled_tabs||'{}')}catch(e){}
    var onCnt=Object.keys(tabsObj).filter(function(k){return tabsObj[k]}).length;
    var whUrl=location.origin+BASE+'/wh/'+t.slug;
    var siteUrl=location.origin+BASE+'/s/'+t.slug;
    var cdLine=t.custom_domain?('<div class="muted" style="margin-top:2px">Domain: <a href="https://'+esc(t.custom_domain)+'" target="_blank" style="color:#059669;font-weight:800">https://'+esc(t.custom_domain)+' &#8599;</a></div>'):'';
    var hl=t.health||{sent:0,failed:0,fail_rate:0,spam_hits:0,spam_risk:false,broadcast_on:tabsObj.broadcast!==false};
    var bcBadge=hl.broadcast_on?'<span class="badge b-ok">&#128227; Broadcast ON</span>':'<span class="badge b-warn">&#128683; Broadcast OFF</span>';
    var riskBadge=hl.spam_risk?'<div style="margin-top:4px"><span class="badge b-bad">&#9888;&#65039; SPAM RISK ('+hl.fail_rate+'% fail'+(hl.spam_hits?(', '+hl.spam_hits+' hits'):'')+')</span></div>':'<div class="muted" style="font-size:11px;margin-top:3px">Sent: '+hl.sent+' &bull; Fail: '+hl.failed+' ('+hl.fail_rate+'%)</div>';
    var ad=t.active_devices||{web:0,mobile:0,total:0};
    var lm=t.limits||{max_total_devices:2,max_numbers:1,max_flows:1,extra_seats:0};
    var devLine='<div class="muted" style="font-size:11px">Seats: <b>'+ad.total+'/'+lm.max_total_devices+'</b> ('+ad.web+' Web, '+ad.mobile+' Mob) &bull; '+lm.max_numbers+' No / '+lm.max_flows+' Flow'+(lm.extra_seats?(' &bull; +'+lm.extra_seats+' Extra'):'')+'</div>';
    h+='<tr>'+
      '<td><b>'+esc(t.business_name)+'</b>'+(t.industry?' <span class="badge b-info">'+esc(t.industry)+'</span>':'')+'<div class="muted">'+esc(t.email||'')+(t.phone?(' &bull; '+esc(t.phone)):'')+'</div><div class="muted">DB Slot: <code>'+esc(t.db_binding)+'</code></div>'+devLine+'</td>'+
      '<td><code style="font-size:11px">'+esc(whUrl)+'</code><div class="muted">Token: <code>'+esc(t.meta_verify_token||'')+'</code></div><div class="muted" style="margin-top:3px">Site: <a href="'+esc(siteUrl)+'" target="_blank" style="color:#b45309;font-weight:700">/s/'+esc(t.slug)+' &#8599;</a></div>'+cdLine+'</td>'+
      '<td><b>&#8377;'+Number(t.monthly_fee||0)+(t.billing_cycle==='yearly'?'/yr':'/mo')+'</b><div class="muted">'+esc(t.plan_name||'')+(t.billing_cycle==='yearly'?' (Yearly)':'')+' &bull; Exp: '+esc(expStr)+'</div>'+(t.status==='trial'?'<div class="muted">Trial: <b>'+Number(t.cust_count||0)+' / '+Number(t.trial_cust_limit||100)+'</b> customers</div>':'')+(t.razorpay_sub_id?'<span class="badge b-info">AutoPay Linked</span>':'')+'</td>'+
      '<td>'+bcBadge+riskBadge+'</td>'+
      '<td>'+stBadge+'</td>'+
      '<td><b>'+onCnt+'</b> / '+ALL_TABS.length+' tabs</td>'+
      '<td style="white-space:nowrap;display:flex;gap:5px;flex-wrap:wrap">'+
        '<button class="sm" onclick="openClientModal('+t.id+')">Edit / Tabs</button> '+
        '<button class="sm '+(hl.broadcast_on?'sec':'gold')+'" onclick="toggleBroadcast('+t.id+')">'+(hl.broadcast_on?'Disable Broadcast':'Allow Broadcast')+'</button> '+
        '<button class="sm sec" onclick="clearSessions('+t.id+')">Reset Devices</button> '+
        '<button class="sm '+(t.status==='suspended'?'ok':'bad')+'" onclick="toggleLock('+t.id+')">'+(t.status==='suspended'?'Unlock':'Lock')+'</button> '+
        '<button class="sm sec" onclick="extend30('+t.id+')">+30 Days</button> '+
        '<button class="sm sec" onclick="copyOnboard('+t.id+')">Copy Info</button>'+
      '</td></tr>';
  });
  document.getElementById('clientsTbl').innerHTML=h;
}
function renderTrials(){
  var ts=DATA.trials||[];
  var h='<tr><th>Business &amp; Owner</th><th>Industry</th><th>Contact</th><th>Plan &amp; Notes</th><th>Status</th><th>Action</th></tr>';
  if(!ts.length)h+='<tr><td colspan="6" class="muted">No trial bookings yet. Bookings from the landing page appear here!</td></tr>';
  ts.forEach(function(r){
    var apBadge=Number(r.autopay_verified)?'<span class="badge b-ok">AutoPay OK</span>':(r.status==='awaiting_autopay'?'<span class="badge b-bad">AutoPay Pending</span>':'<span class="badge b-info">Free Trial</span>');
    var badge=r.status==='created'?'<span class="badge b-ok">CREATED</span>':(r.status==='pending'?'<span class="badge b-warn">READY</span>':'<span class="badge b-info">AWAITING PAY</span>');
    var act=r.status==='pending'?'<button class="sm gold" onclick="createFromTrial('+r.id+')">&#9889; 1-Click Create Client</button>':(r.status==='created'?'<span class="muted">Onboarded</span>':'<span class="muted">Blocked until AutoPay</span>');
    h+='<tr>'+
      '<td><b>'+esc(r.business_name)+'</b><div class="muted">'+esc(r.owner_name||'')+'</div><div class="muted">'+new Date(Number(r.created_at||0)*1000).toLocaleString('en-IN')+'</div></td>'+
      '<td><b>'+esc(r.industry)+'</b></td>'+
      '<td>'+esc(r.phone||'')+'<div class="muted">'+esc(r.email||'')+'</div></td>'+
      '<td><b>'+esc(r.plan_name||'')+' ('+esc(r.billing_cycle||'monthly')+')</b> '+apBadge+'<div class="muted">'+esc(r.notes||'')+'</div></td>'+
      '<td>'+badge+'</td>'+
      '<td>'+act+'</td></tr>';
  });
  document.getElementById('trialsTbl').innerHTML=h;
}
function createFromTrial(trId){
  var r=(DATA.trials||[]).find(function(x){return Number(x.id)===Number(trId)});
  if(!r)return;
  openClientModal(0);
  document.getElementById('cmTrialId').value=r.id;
  document.getElementById('cmBiz').value=r.business_name||'';
  document.getElementById('cmOwner').value=r.owner_name||'';
  document.getElementById('cmPhone').value=r.phone||'';
  document.getElementById('cmEmail').value=r.email||'';
  document.getElementById('cmSlug').value=String(r.business_name||'client').toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,16)||('c'+r.id);
  document.getElementById('cmStatus').value='trial';
  var exp7=Math.floor(Date.now()/1000)+7*86400;
  document.getElementById('cmExp').value=new Date(exp7*1000).toISOString().slice(0,10);
  var pl=String(r.plan_name||'business').toLowerCase();
  applyPreset(pl==='autopilot'?'autopilot':(pl==='starter'?'starter':'business'));
  var cy=String(r.billing_cycle||'monthly').toLowerCase()==='yearly'?'yearly':'monthly';
  document.getElementById('cmCycle').value=cy;
  if(r.monthly_fee){
    document.getElementById('cmFee').value=Number(r.monthly_fee);
  }else if(cy==='yearly'){
    var curF=Number(document.getElementById('cmFee').value)||1999;
    document.getElementById('cmFee').value=Math.round(curF*12*0.9);
  }
  if(r.industry==='frames'){
    ['gallery','aiuse','customtemplates','tracking','codlabel'].forEach(function(k){var el=document.querySelector('.cmTabCk[data-tab="'+k+'"]');if(el)el.checked=true});
  }else if(r.industry==='ecommerce'){
    ['tracking','codlabel','shop','shoporders'].forEach(function(k){var el=document.querySelector('.cmTabCk[data-tab="'+k+'"]');if(el)el.checked=true});
  }
  var bcEl=document.querySelector('.cmTabCk[data-tab="broadcast"]');
  if(bcEl)bcEl.checked=false;
  document.getElementById('cmPack').value=r.industry||'';
  if(document.getElementById('cmIndustry'))document.getElementById('cmIndustry').value=r.industry||'';
  renderAllowedPacks(r.industry?[r.industry]:[]);
  if(r.has_pass){
    document.getElementById('cmPass').value='';
    document.getElementById('cmPassHint').textContent='(Customer set password in Trial! Leave blank to keep theirs)';
  }else{
    document.getElementById('cmPass').value='Pv@'+String(Math.floor(100000+Math.random()*900000));
    document.getElementById('cmPassHint').textContent='(min 6 chars, required)';
  }
}
function renderAutoPay(){
  var ap=DATA.autopay||{};
  var isOn=ap.require_autopay_trial===undefined?true:!!Number(ap.require_autopay_trial);
  ['apGateBtn','apGateBtnTr','apGateBtnSet'].forEach(function(id){
    var el=document.getElementById(id);
    if(!el)return;
    el.textContent='Trial AutoPay: '+(isOn?'ON':'OFF');
    el.className='sm '+(isOn?'ok':'sec');
  });
  document.getElementById('rzKeyId').value=ap.razorpay_key_id||'';
  document.getElementById('rzGstin').value=ap.gstin||'33BQHPL4753K1ZL';
  var fb=document.getElementById('fcmStatusBadge');
  if(fb){fb.textContent=ap.has_fcm?'FCM Push: Connected':'FCM Push: Not Set';fb.className='badge '+(ap.has_fcm?'b-ok':'b-warn');}
  var ab=document.getElementById('apkStatusBadge');
  if(ab){ab.textContent=ap.has_apk?('APK Live ('+(ap.apk_updated_at?new Date(Number(ap.apk_updated_at)*1000).toLocaleDateString('en-IN'):'Ready')+')'):'APK: Not Uploaded';ab.className='badge '+(ap.has_apk?'b-ok':'b-warn');}
  var mp=DATA.meta||{};
  if(document.getElementById('tpAppId'))document.getElementById('tpAppId').value=mp.app_id||'';
  if(document.getElementById('tpConfigId'))document.getElementById('tpConfigId').value=mp.config_id||'';
  if(document.getElementById('tpVerifyTok'))document.getElementById('tpVerifyTok').value=mp.verify_token||'dhanvaflow_meta_verify';
  var tpb=document.getElementById('tpStatusBadge');
  if(tpb){
    var tpOk=!!(mp.app_id&&mp.has_secret&&mp.config_id);
    tpb.textContent=tpOk?'Tech Provider Ready':'Setup Pending';
    tpb.className='badge '+(tpOk?'b-ok':'b-warn');
  }
  var ph='<tr><th>Client</th><th>Amount</th><th>Status</th><th>Payment ID</th><th>Date</th></tr>';
  var ps=DATA.payments||[];
  if(!ps.length)ph+='<tr><td colspan="5" class="muted">No payments recorded yet.</td></tr>';
  ps.forEach(function(p){
    ph+='<tr><td>'+esc(p.business_name||('Tenant #'+p.tenant_id))+'</td><td>&#8377;'+Number(p.amount||0)+'</td><td><span class="badge b-ok">'+esc(p.status||'')+'</span></td><td><code>'+esc(p.razorpay_payment_id||'')+'</code></td><td>'+new Date(Number(p.created_at||0)*1000).toLocaleString('en-IN')+'</td></tr>';
  });
  document.getElementById('payTbl').innerHTML=ph;
}
function presetMap(kind){
  var m={};
  ALL_TABS.forEach(function(t){m[t.id]=false});
  var starter=['dashboard','automations','templates','inbox','manual','customers','numbers','settings'];
  var business=starter.concat(['broadcast','tracking','billing','ads','shop','shoporders','shopsite']);
  var autopilot=business.concat(['agent']);
  var pick=kind==='autopilot'?autopilot:(kind==='business'?business:starter);
  pick.forEach(function(k){m[k]=true});
  m.appsale=false;
  return m;
}
function renderModalTabs(obj){
  document.getElementById('cmTabs').innerHTML=ALL_TABS.map(function(t){
    return '<label class="tabChip"><input type="checkbox" class="cmTabCk" data-tab="'+t.id+'"'+(obj[t.id]?' checked':'')+'><span>'+t.icon+' '+esc(t.label)+'</span></label>';
  }).join('');
}
function applyPreset(kind){
  renderModalTabs(presetMap(kind));
  var meta={starter:{n:'Starter',f:999},business:{n:'Business',f:1999},autopilot:{n:'Autopilot',f:3499}}[kind];
  if(meta){
    document.getElementById('cmPlan').value=meta.n;
    document.getElementById('cmFee').value=meta.f;
  }
}
function toggleFrameTools(){
  ['gallery','aiuse','customtemplates'].forEach(function(id){
    var el=document.querySelector('.cmTabCk[data-tab="'+id+'"]');
    if(el)el.checked=!el.checked;
  });
}
function renderAllowedPacks(arr){
  var set=new Set(Array.isArray(arr)?arr:[]);
  var el=document.getElementById('cmAllowedPacks');
  if(!el)return;
  el.innerHTML=(PACKS||[]).map(function(p){
    return '<label class="tabChip"><input type="checkbox" class="cmAllowedCk" data-pack="'+p.id+'"'+(set.has(p.id)?' checked':'')+'><span>'+esc(p.icon)+' '+esc(p.name)+'</span></label>';
  }).join('');
}
function onCmPackPick(pid){
  if(!pid)return;
  var ck=document.querySelector('.cmAllowedCk[data-pack="'+pid+'"]');
  if(ck)ck.checked=true;
  var indEl=document.getElementById('cmIndustry');
  if(indEl&&!indEl.value)indEl.value=pid;
}
function openClientModal(id){
  document.getElementById('cmErr').textContent='';
  var t=(DATA.tenants||[]).find(function(x){return Number(x.id)===Number(id)})||null;
  document.getElementById('cmId').value=t?t.id:0;
  document.getElementById('cmTrialId').value='0';
  document.getElementById('cmPackWrap').style.display=t?'none':'block';
  document.getElementById('cmPack').value='';
  if(document.getElementById('cmIndustry'))document.getElementById('cmIndustry').value=t?(t.industry||''):'';
  if(document.getElementById('cmCustomDom'))document.getElementById('cmCustomDom').value=t?(t.custom_domain||''):'';
  if(document.getElementById('cmExtraSeats')){
    var lObj={};try{lObj=JSON.parse((t&&t.limits_json)||'{}')}catch(e){}
    document.getElementById('cmExtraSeats').value=Number(lObj.extra_seats||0);
  }
  var ap=[];
  if(t){try{ap=JSON.parse(t.allowed_packs||'[]')}catch(e){ap=[]}}
  renderAllowedPacks(ap);
  document.getElementById('cmTitle').textContent=t?('Edit Client: '+t.business_name):'Add New Client';
  document.getElementById('cmBiz').value=t?t.business_name:'';
  document.getElementById('cmOwner').value=t?(t.owner_name||''):'';
  document.getElementById('cmSlug').value=t?t.slug:'';
  document.getElementById('cmSlug').disabled=!!t;
  document.getElementById('cmPhone').value=t?(t.phone||''):'';
  document.getElementById('cmEmail').value=t?(t.email||''):'';
  document.getElementById('cmPass').value='';
  document.getElementById('cmPassHint').textContent=t?'(leave blank to keep unchanged)':'(min 6 chars, required)';
  document.getElementById('cmPlan').value=t?(t.plan_name||'Starter'):'Starter';
  document.getElementById('cmCycle').value=t?(t.billing_cycle||'monthly'):'monthly';
  document.getElementById('cmFee').value=t?Number(t.monthly_fee||0):999;
  document.getElementById('cmStatus').value=t?(t.status||'active'):'active';
  document.getElementById('cmTrialLimit').value=t?Number(t.trial_cust_limit||100):100;
  var expTs=t&&t.expires_at?Number(t.expires_at):(Math.floor(Date.now()/1000)+30*86400);
  document.getElementById('cmExp').value=new Date(expTs*1000).toISOString().slice(0,10);
  document.getElementById('cmMetaVT').value=t?(t.meta_verify_token||''):'';
  document.getElementById('cmMetaSec').value='';
  var tabs=presetMap('starter');
  if(t){try{tabs=JSON.parse(t.enabled_tabs||'{}')}catch(e){}}
  renderModalTabs(tabs);
  document.getElementById('cModal').style.display='flex';
}
function closeClientModal(){document.getElementById('cModal').style.display='none'}
async function saveClient(){
  var err=document.getElementById('cmErr'),btn=document.getElementById('cmSaveBtn');
  err.textContent='';btn.disabled=true;
  var tabs={};
  document.querySelectorAll('.cmTabCk').forEach(function(c){tabs[c.getAttribute('data-tab')]=c.checked});
  var allowedPacks=[];
  document.querySelectorAll('.cmAllowedCk').forEach(function(c){if(c.checked)allowedPacks.push(c.getAttribute('data-pack'))});
  var pickedPack=document.getElementById('cmPack').value||'';
  if(pickedPack&&allowedPacks.indexOf(pickedPack)<0)allowedPacks.push(pickedPack);
  var expVal=document.getElementById('cmExp').value;
  var expTs=expVal?Math.floor(new Date(expVal+'T23:59:59Z').getTime()/1000):0;
  try{
    await api('/master/tenants',{method:'POST',body:JSON.stringify({
      id:Number(document.getElementById('cmId').value)||0,
      trial_id:Number(document.getElementById('cmTrialId').value)||0,
      pack_id:pickedPack,
      industry:(document.getElementById('cmIndustry')&&document.getElementById('cmIndustry').value)||pickedPack||allowedPacks[0]||'',
      custom_domain:(document.getElementById('cmCustomDom')&&document.getElementById('cmCustomDom').value)||'',
      limits:{extra_seats:Math.max(0,Number((document.getElementById('cmExtraSeats')||{}).value)||0)},
      allowed_packs:allowedPacks,
      business_name:document.getElementById('cmBiz').value,
      owner_name:document.getElementById('cmOwner').value,
      slug:document.getElementById('cmSlug').value,
      phone:document.getElementById('cmPhone').value,
      email:document.getElementById('cmEmail').value,
      password:document.getElementById('cmPass').value,
      plan_name:document.getElementById('cmPlan').value,
      billing_cycle:document.getElementById('cmCycle').value||'monthly',
      monthly_fee:Number(document.getElementById('cmFee').value)||0,
      status:document.getElementById('cmStatus').value,
      trial_cust_limit:Number(document.getElementById('cmTrialLimit').value)||100,
      expires_at:expTs,
      meta_verify_token:document.getElementById('cmMetaVT').value,
      meta_app_secret:document.getElementById('cmMetaSec').value,
      enabled_tabs:tabs
    })});
    closeClientModal();
    await loadAll();
  }catch(e){err.textContent=e.message||'Save failed'}
  btn.disabled=false;
}
async function clearSessions(id){
  var t=(DATA.tenants||[]).find(function(x){return x.id===id});
  if(!t||!confirm('Log out all active Computer & Mobile sessions for '+t.business_name+'?'))return;
  try{await api('/master/tenants/'+id+'/clear-sessions',{method:'POST',body:'{}'});await loadAll();}catch(e){alert(e.message||'Action failed')}
}
async function toggleBroadcast(id){
  var t=(DATA.tenants||[]).find(function(x){return x.id===id});
  if(!t)return;
  try{await api('/master/tenants/'+id+'/broadcast-toggle',{method:'POST',body:'{}'});await loadAll();}catch(e){alert(e.message||'Action failed')}
}
async function toggleLock(id){
  var t=(DATA.tenants||[]).find(function(x){return x.id===id});
  if(!t)return;
  var next=t.status==='suspended'?'active':'suspended';
  if(!confirm((next==='suspended'?'Lock / Suspend ':'Unlock ')+t.business_name+'?'))return;
  try{await api('/master/tenants/'+id+'/status',{method:'POST',body:JSON.stringify({status:next})});await loadAll();}catch(e){alert(e.message||'Action failed')}
}
async function extend30(id){
  try{await api('/master/tenants/'+id+'/extend',{method:'POST',body:JSON.stringify({days:30})});await loadAll();}catch(e){alert(e.message||'Action failed')}
}
async function copyOnboard(id){
  var t=(DATA.tenants||[]).find(function(x){return x.id===id});if(!t)return;
  var txt='*Welcome to DhanvaFlow ('+t.business_name+')*\\n\\n'+
    'App Login Link: '+location.origin+BASE+'\\n'+
    'Email: '+t.email+'\\n'+
    'Webhook URL (Meta App): '+location.origin+BASE+'/wh/'+t.slug+'\\n'+
    'Verify Token: '+(t.meta_verify_token||'');
  try{await navigator.clipboard.writeText(txt);alert('Client onboarding details copied!')}catch(e){alert(txt)}
}
async function toggleAutoPayGate(){
  var ap=DATA.autopay||{};
  var cur=ap.require_autopay_trial===undefined?1:Number(ap.require_autopay_trial);
  var next=cur?0:1;
  try{
    var r=await api('/master/autopay-toggle',{method:'POST',body:JSON.stringify({require_autopay_trial:next})});
    if(!DATA.autopay)DATA.autopay={};
    DATA.autopay.require_autopay_trial=r.require_autopay_trial;
    renderAutoPay();
  }catch(e){alert(e.message||'Could not update AutoPay setting')}
}
async function saveAutoPay(){
  var m=document.getElementById('apMsg');m.textContent='Saving...';
  try{
    var r=await api('/master/autopay',{method:'POST',body:JSON.stringify({
      razorpay_key_id:document.getElementById('rzKeyId').value,
      razorpay_key_secret:document.getElementById('rzKeySec').value,
      razorpay_webhook_secret:document.getElementById('rzWhSec').value,
      gstin:document.getElementById('rzGstin').value,
      fcm_service_account:(document.getElementById('rzFcmSa')&&document.getElementById('rzFcmSa').value)||''
    })});
    m.textContent='Saved!';
    document.getElementById('rzKeySec').value='';
    document.getElementById('rzWhSec').value='';
    if(document.getElementById('rzFcmSa'))document.getElementById('rzFcmSa').value='';
    if(!DATA.autopay)DATA.autopay={};
    if(r&&r.has_fcm!==undefined)DATA.autopay.has_fcm=r.has_fcm;
    renderAutoPay();
  }catch(e){m.textContent=e.message||'Error'}
}
async function uploadMasterApk(){
  var inp=document.getElementById('apkFile'),m=document.getElementById('apkUpMsg'),b=document.getElementById('apkUpBtn');
  var f=inp&&inp.files&&inp.files[0];
  if(!f){if(m)m.textContent='Select a .apk file first';return;}
  if(b)b.disabled=true;if(m)m.textContent='Uploading APK ('+Math.round(f.size/104857.6)/10+' MB)...';
  try{
    var r=await fetch(BASE+'/api/master/apk',{method:'POST',headers:{'content-type':'application/vnd.android.package-archive'},body:f,credentials:'same-origin'});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok)throw new Error(d.error||'Upload failed');
    if(m)m.textContent='Uploaded APK cleanly!';
    if(inp)inp.value='';
    if(!DATA.autopay)DATA.autopay={};
    DATA.autopay.has_apk=true;DATA.autopay.apk_updated_at=d.apk_updated_at||Math.floor(Date.now()/1000);
    renderAutoPay();
  }catch(e){if(m)m.textContent=e.message||'Error';}
  if(b)b.disabled=false;
}
async function saveMasterMeta(){
  var m=document.getElementById('tpMsg');if(m)m.textContent='Saving...';
  try{
    var r=await api('/master/meta-cfg',{method:'POST',body:JSON.stringify({
      meta_app_id:(document.getElementById('tpAppId')||{}).value||'',
      meta_app_secret:(document.getElementById('tpAppSec')||{}).value||'',
      meta_config_id:(document.getElementById('tpConfigId')||{}).value||'',
      meta_verify_token:(document.getElementById('tpVerifyTok')||{}).value||''
    })});
    if(document.getElementById('tpAppSec'))document.getElementById('tpAppSec').value='';
    DATA.meta=r.meta||DATA.meta;
    renderAutoPay();
    if(m)m.textContent='Tech Provider settings saved!';
  }catch(e){if(m)m.textContent=e.message||'Save failed';}
}
function copyAppReviewNotes(){
  var txt='[whatsapp_business_management]\\n'+
    'DhanvaFlow is a multi-tenant SaaS WhatsApp CRM & Automation platform for SMBs. Merchants sign into their DhanvaFlow dashboard and click "Connect WhatsApp" (Embedded Signup v4, including WhatsApp Business App Coexistence onboarding). We request whatsapp_business_management to exchange the OAuth code, list and link the client\\'s WABA & Phone Number ID, subscribe the WABA webhook (messages, smb_message_echoes, history, smb_app_state_sync, account_update), and allow merchants to create, sync, and manage approved message templates inside their isolated workspace.\\n\\n'+
    '[whatsapp_business_messaging]\\n'+
    'Once connected via Embedded Signup, merchants use DhanvaFlow Live Inbox and no-code workflow automations to receive customer inquiries, trigger automated replies/order confirmations, mirror mobile WhatsApp Business App replies (smb_message_echoes), and send opt-in notifications via WhatsApp Cloud API.\\n\\n'+
    '[Screencast Checklist]\\n'+
    '1. Open https://priyavisuals.shop/bot and log into client workspace.\\n'+
    '2. Go to Numbers -> Click Connect Mobile App (Coexistence) or Connect Cloud API -> Complete Embedded Signup popup.\\n'+
    '3. Go to Templates -> Sync / create template -> Go to Live Inbox -> Send & receive live WhatsApp message + show mobile echo sync.';
  try{navigator.clipboard.writeText(txt);alert('Meta App Review notes & screencast checklist copied!')}catch(e){alert(txt)}
}
async function doLogout(){await api('/auth/logout',{method:'POST',body:'{}'}).catch(function(){});location.href=BASE||'/'}
loadAll().catch(function(e){alert(e.message)});
</script></body></html>`;
}

export function injectClientHtml(rawHtml, base, tenant, user, hasRazorpay, trialInfo = null, hasApk = false, limitsMeta = null) {
  const b = String(base || "");
  const tabs = (() => { try { return JSON.parse(tenant.enabled_tabs || "{}"); } catch (e) { return {}; } })();
  const allowedPacks = (() => { try { const a = JSON.parse(tenant.allowed_packs || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } })();
  const disabledCss = Object.keys(tabs).filter(k => tabs[k] === false).map(k => `nav button[data-page="${k}"]{display:none!important}`).join("") +
    (tabs.gallery === false ? "#pvmFrameOnlyControls{display:none!important}" : "") +
    (!allowedPacks.length ? "button[onclick*=\"saasOpenIndustryModal\"]{display:none!important}" : "");
  const info = JSON.stringify({
    business_name: tenant.business_name || "WhatsApp CRM",
    slug: tenant.slug || "",
    email: user.email || "",
    plan_name: tenant.plan_name || "Starter",
    billing_cycle: tenant.billing_cycle || "monthly",
    monthly_fee: Number(tenant.monthly_fee || 0),
    expires_at: Number(tenant.expires_at || 0),
    autopay_linked: !!tenant.razorpay_sub_id,
    webhook_url: b + "/wh/" + (tenant.slug || ""),
    public_website: b + "/s/" + (tenant.slug || ""),
    industry: tenant.industry || (allowedPacks[0] || "ecommerce"),
    verify_token: tenant.meta_verify_token || "",
    has_razorpay: !!hasRazorpay,
    has_apk: !!hasApk,
    allowed_packs: allowedPacks,
    trial_info: trialInfo || { isTrial: String(tenant.status || "") === "trial", count: 0, limit: 100, locked: false },
    limits_info: limitsMeta || { limits: { max_numbers: 1, max_flows: 1, max_total_devices: 2, max_web: 1, max_mobile: 1, strict_split: true, extra_seats: 0 }, devices: { web: 0, mobile: 0, total: 0 } },
    tabs
  });
  const execThemeCss = `
:root{--nav:#0F172A;--accent:#059669;--bg:#F8FAFC;--text:#0F172A}
body{background:#F8FAFC!important;color:#0F172A!important;font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif!important}
aside{background:#0F172A!important;color:#E2E8F0!important;border-right:1px solid #1E293B!important}
aside::-webkit-scrollbar{width:5px}
aside::-webkit-scrollbar-thumb{background:#334155;border-radius:9px}
#saasNavCourierBtn::before{content:'\\1F69A';width:22px;text-align:center;font-size:16px;flex:none}
aside h1{color:#FFFFFF!important;font-weight:800!important;letter-spacing:-.3px}
aside nav button{color:#CBD5E1!important;font-weight:600!important;border-radius:9px!important;transition:background .15s,color .15s!important}
aside nav button:hover{background:#1E293B!important;color:#FFFFFF!important}
aside nav button.active{background:linear-gradient(135deg,#059669,#047857)!important;color:#FFFFFF!important;box-shadow:0 4px 12px rgba(5,150,105,.3)!important}
main{background:#F8FAFC!important}
.card,.panel{background:#FFFFFF!important;border:1px solid #E2E8F0!important;border-radius:14px!important;box-shadow:0 1px 3px rgba(15,23,42,.05)!important}
button,.btn{background:#0F172A;color:#FFFFFF;border-radius:9px}
button.secondary,.secondary{background:#F1F5F9!important;color:#1E293B!important;border:1px solid #CBD5E1!important}
input:focus,select:focus,textarea:focus{outline:2px solid rgba(5,150,105,.24)!important;border-color:#059669!important}
.ib-chead{background:#0F172A!important;border-bottom:2px solid #059669!important}
.ib-row.sel{background:#ECFDF5!important;box-shadow:inset 3px 0 0 #059669!important}
.ib-badge{background:#059669!important;color:#FFFFFF!important}
`;
  const headScript = `<style>${execThemeCss}${disabledCss}</style>` +
    (hasRazorpay ? '<script src="https://checkout.razorpay.com/v1/checkout.js"></script>' : "") +
    `<script>
(function(){
  var BASE=${JSON.stringify(b)};
  window.__PV_BASE=BASE;
  var SC=${info};
  window.__SAAS_CLIENT=SC;
  function prefixUrl(u){
    if(typeof u!=='string'||!BASE)return u;
    if(u.indexOf(BASE+'/')===0||u===BASE)return u;
    if(u.indexOf('/api/')===0||u.indexOf('/media/')===0||u==='/sw.js'||u==='/manifest.webmanifest'||u==='/icon-192.png'||u==='/icon-512.png'||u==='/cod-label'||u==='/design'||u==='/frame'||u==='/shop'||u==='/privacy'||u==='/connect-whatsapp'||u==='/'){
      return BASE+(u==='/'?'':u);
    }
    return u;
  }
  window.__pvOrigFetch=window.fetch;
  window.fetch=async function(u,o){
    var res=await window.__pvOrigFetch.call(this,prefixUrl(u),o);
    if(res&&res.status===402&&typeof window.saasOpenSubModal==='function'){
      setTimeout(function(){window.saasOpenSubModal()},60);
    }
    return res;
  };
  var origOpen=window.open;
  window.open=function(u,n,f){return origOpen.call(this,prefixUrl(u),n,f)};
  var origRS=history.replaceState;
  history.replaceState=function(s,t,u){return origRS.call(this,s,t,typeof u==='string'?prefixUrl(u):u)};
})();
</script>`;
  const bodyHook = `(function(){
  var BASE=${JSON.stringify(b)};
  var SC=window.__SAAS_CLIENT||{};
  function firstAllowedTab(){
    var keys=Object.keys(SC.tabs||{});
    for(var i=0;i<keys.length;i++){if(SC.tabs[keys[i]])return keys[i]}
    return 'inbox';
  }
  var h1=document.querySelector('aside h1');
  if(h1&&SC.business_name)h1.textContent=SC.business_name;
  document.title=SC.business_name||'WhatsApp CRM';
  try{
    var cur=localStorage.getItem('pv_last_page')||'';
    if(cur&&SC.tabs&&SC.tabs[cur]===false)localStorage.setItem('pv_last_page',firstAllowedTab());
  }catch(e){}
  if(typeof window.page==='function'){
    var origPage=window.page;
    window.page=function(p){
      if(SC.tabs&&SC.tabs[p]===false)p=firstAllowedTab();
      if(p==='shopsite'){setTimeout(function(){if(typeof window.saasOpenSiteModal==='function')window.saasOpenSiteModal()},10);return;}
      return origPage.call(this,p);
    };
  }
  document.addEventListener('click',function(ev){
    var b=ev.target&&ev.target.closest&&ev.target.closest('nav button[data-page="shopsite"]');
    if(b){ev.preventDefault();ev.stopPropagation();if(typeof window.saasOpenSiteModal==='function')window.saasOpenSiteModal();}
  },true);
  window.showLogin=function(){location.href=BASE||'/'};
  window.logout=async function(){
    try{await window.__pvOrigFetch(BASE+'/api/auth/logout',{method:'POST',credentials:'same-origin'})}catch(e){}
    location.href=BASE||'/';
  };
  window.__pvPwaPrompt=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pvPwaPrompt=e;});
  window.saasInstallAndroid=async function(){
    if(SC.has_apk){
      location.href=BASE+'/api/saas/apk';
      return;
    }
    if(window.__pvPwaPrompt){
      try{window.__pvPwaPrompt.prompt();await window.__pvPwaPrompt.userChoice;window.__pvPwaPrompt=null;return;}catch(e){}
    }
    alert('Open Chrome top-right menu (3 dots) -> "Install app" / "Add to Home screen" to install DhanvaFlow on your Android phone with instant alerts!');
  };
  var isApkEnv=/DhanvaFlowApp|PVBotCRMApp|PVFramesApp/i.test(navigator.userAgent||'');
  window.saasOpenSubModal=function(){
    var old=document.getElementById('saasSubModal');if(old)old.remove();
    var d=document.createElement('div');
    d.id='saasSubModal';
    d.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:14px;z-index:99999';
    var expStr=SC.expires_at?new Date(SC.expires_at*1000).toLocaleDateString('en-IN'):'Active';
    var wh=location.origin+SC.webhook_url;
    var tr=SC.trial_info||{};
    var trLine=tr.isTrial?('<div><b>Free Trial Usage:</b> <span style="color:'+(tr.locked?'#b91c1c':'#d97706')+';font-weight:800">'+Number(tr.count||0)+' / '+Number(tr.limit||100)+' Unique Customers</span>'+(tr.locked?' (Replies Locked — Pay to Reply!)':'')+'</div>'):'';
    var unitLbl=SC.billing_cycle==='yearly'?'/yr (10% OFF)':'/mo';
    var lm=(SC.limits_info&&SC.limits_info.limits)||{max_numbers:1,max_flows:1,max_total_devices:2,max_web:1,max_mobile:1,strict_split:true,extra_seats:0};
    var dv=(SC.limits_info&&SC.limits_info.devices)||{web:0,mobile:0,total:0};
    var seatRule=lm.strict_split?(lm.max_web+' Computer + '+lm.max_mobile+' Mobile'):('Up to '+lm.max_total_devices+' Team Seats (PC/Mobile)');
    var extraSeatWa='https://wa.me/917010379909?text='+encodeURIComponent('Hi DhanvaFlow Team, please add Extra Team Inbox Seat (Rs 200/month per person) for my account: '+SC.business_name+' ('+SC.slug+')');
    var apkBtn=!isApkEnv?('<button type="button" onclick="saasInstallAndroid()" style="width:100%;background:#059669;color:#fff;margin-bottom:8px;padding:10px;border-radius:10px;font-weight:800;border:0;cursor:pointer">&#128242; '+(SC.has_apk?'Download Android App (.APK)':'Install Mobile App (Android)')+'</button>'):'';
    d.innerHTML='<div style="background:#fff;border-radius:14px;padding:20px;max-width:460px;width:100%;max-height:92vh;overflow-y:auto;color:#0f172a;box-shadow:0 20px 45px rgba(0,0,0,.25)">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0">&#128179; Plan &amp; Meta Webhook</h3><button type="button" onclick="this.closest(\\'#saasSubModal\\').remove()" style="background:#f1f5f9;color:#334155;padding:5px 10px">Close</button></div>'+
      '<div style="font-size:13px;background:#f8fafc;border:1px solid #e2e8f0;padding:10px;border-radius:10px;margin-bottom:10px">'+
        '<div><b>Business:</b> '+SC.business_name+'</div>'+
        '<div><b>Plan:</b> '+SC.plan_name+' ('+(SC.monthly_fee?('&#8377;'+SC.monthly_fee+unitLbl):'Custom')+')</div>'+
        trLine+
        '<div><b>Active Devices:</b> '+dv.total+' / '+lm.max_total_devices+' ('+dv.web+' Computer, '+dv.mobile+' Mobile)</div>'+
        '<div><b>Limits:</b> '+seatRule+' &bull; '+lm.max_numbers+' Number(s) &bull; '+lm.max_flows+' Flow(s)</div>'+
        '<div><b>Messages:</b> <span style="color:#15803d;font-weight:700">Unlimited (Zero Extra Charge)</span></div>'+
        '<div><b>Valid Till:</b> '+expStr+' &bull; <b>AutoPay:</b> '+(SC.autopay_linked?'<span style="color:#15803d;font-weight:700">Active</span>':'Not Linked')+'</div>'+
      '</div>'+
      '<div style="font-size:12px;background:#fefce8;border:1px solid #fde68a;padding:9px 10px;border-radius:10px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
        '<span><b>Need Extra Team Inbox?</b> Add member at <b>&#8377;200/mo</b> per seat</span>'+
        '<a href="'+extraSeatWa+'" target="_blank" style="background:#d97706;color:#fff;padding:5px 10px;border-radius:7px;font-weight:700;text-decoration:none;font-size:11px">+ Add Seat (&#8377;200/mo)</a>'+
      '</div>'+
      apkBtn+
      '<div style="font-size:12px;background:#eff6ff;border:1px solid #bfdbfe;padding:10px;border-radius:10px;margin-bottom:12px">'+
        '<b>Your Meta App Webhook URL:</b><br><code style="word-break:break-all">'+wh+'</code><br>'+
        '<b>Verify Token:</b> <code>'+SC.verify_token+'</code>'+
      '</div>'+
      (SC.has_razorpay&&SC.monthly_fee>0?'<button type="button" id="saasApBtn" onclick="saasStartAutoPay()" style="width:100%;background:#d97706;color:#fff;margin-bottom:8px">&#128179; Setup / Renew UPI AutoPay (&#8377;'+SC.monthly_fee+unitLbl+')</button>':'')+
      '<div id="saasApMsg" style="font-size:12px;color:#b91c1c"></div>'+
      '<div style="margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px">'+
        '<b style="font-size:12px;display:block;margin-bottom:6px">&#128274; Change Login Password</b>'+
        '<input id="saasCurPass" type="password" placeholder="Current password" style="width:100%;padding:7px 9px;border:1px solid #cbd5e1;border-radius:7px;margin-bottom:6px;font-size:12px">'+
        '<input id="saasNewPass" type="password" placeholder="New password (min 6 chars)" style="width:100%;padding:7px 9px;border:1px solid #cbd5e1;border-radius:7px;margin-bottom:6px;font-size:12px">'+
        '<button type="button" id="saasPwBtn" onclick="saasChangePass()" style="width:100%;background:#0f172a;color:#fff;font-size:12px;padding:8px">Update Password</button>'+
        '<div id="saasPwMsg" style="font-size:11px;margin-top:4px;font-weight:700"></div>'+
      '</div>'+
      '<button type="button" onclick="logout()" style="width:100%;background:#fee2e2;color:#b91c1c;margin-top:8px">Logout</button>'+
      '<a href="'+BASE+'/api/saas/export-csv" style="display:block;text-align:center;margin-top:8px;font-size:12px;color:#047857;font-weight:700;text-decoration:none">&#11015; Export All Customers &amp; Orders (CSV)</a>'+
    '</div>';
    document.body.appendChild(d);
  };
  window.saasChangePass=async function(){
    var m=document.getElementById('saasPwMsg'),b=document.getElementById('saasPwBtn');
    var cur=(document.getElementById('saasCurPass')||{}).value||'';
    var nw=(document.getElementById('saasNewPass')||{}).value||'';
    if(!cur||nw.length<6){if(m){m.style.color='#b91c1c';m.textContent='Enter current password & new password (min 6 chars).'}return;}
    if(b)b.disabled=true;if(m){m.style.color='#475569';m.textContent='Updating...';}
    try{
      var r=await window.__pvOrigFetch(BASE+'/api/saas/change-password',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({current_password:cur,new_password:nw}),credentials:'same-origin'});
      var d=await r.json().catch(function(){return {}});
      if(!r.ok)throw new Error(d.error||'Failed');
      if(m){m.style.color='#15803d';m.textContent='Password updated successfully!';}
      document.getElementById('saasCurPass').value='';document.getElementById('saasNewPass').value='';
    }catch(e){if(m){m.style.color='#b91c1c';m.textContent=e.message||'Error';}}
    if(b)b.disabled=false;
  };
  window.saasStartAutoPay=async function(){
    var m=document.getElementById('saasApMsg'),b=document.getElementById('saasApBtn');
    if(m){m.style.color='#475569';m.textContent='Starting AutoPay mandate...'}
    if(b)b.disabled=true;
    try{
      var r=await window.__pvOrigFetch(BASE+'/api/sub/create',{method:'POST',headers:{'content-type':'application/json'},body:'{}',credentials:'same-origin'});
      var d=await r.json().catch(function(){return {}});
      if(!r.ok)throw new Error(d.error||'Failed');
      if(typeof Razorpay!=='undefined'&&d.key_id&&d.subscription_id){
        var rz=new Razorpay({
          key:d.key_id,subscription_id:d.subscription_id,name:'DhanvaFlow',description:SC.plan_name+' AutoPay',
          handler:async function(resp){
            var vr=await window.__pvOrigFetch(BASE+'/api/sub/verify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(resp),credentials:'same-origin'});
            var vd=await vr.json().catch(function(){return {}});
            if(vr.ok&&vd.ok){alert('AutoPay Activated!');location.reload()}else if(m){m.style.color='#b91c1c';m.textContent=vd.error||'Verification pending'}
          }
        });
        rz.open();if(m)m.textContent='';
      }else if(d.short_url){location.href=d.short_url;}
    }catch(e){if(m){m.style.color='#b91c1c';m.textContent=e.message||'Failed'}}
    if(b)b.disabled=false;
  };
  var topRight=document.querySelector('.top>span');
  var tri=SC.trial_info||{};
  window.saasOpenSiteModal=async function(){
    var old=document.getElementById('saasSiteModal');if(old)old.remove();
    var m=document.createElement('div');
    m.id='saasSiteModal';
    m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto';
    m.innerHTML='<div style="background:#fff;border-radius:18px;padding:22px;max-width:780px;width:100%;max-height:92vh;overflow-y:auto;color:#0f172a;box-shadow:0 24px 55px rgba(0,0,0,.32)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap"><h3 style="margin:0">&#127760; Royal Website Studio &amp; Google Drive Gallery</h3><button type="button" onclick="this.closest(\\'#saasSiteModal\\').remove()" style="background:#f1f5f9;color:#334155;padding:6px 12px;border-radius:8px">Close</button></div><div id="siteBody" style="font-size:13px;color:#475569">Loading website studio...</div></div>';
    document.body.appendChild(m);
    var body=document.getElementById('siteBody');
    try{
      var r=await window.__pvOrigFetch(BASE+'/api/saas/website',{credentials:'same-origin'});
      var d=await r.json();
      if(!r.ok)throw new Error(d.error||'Failed to load');
      var site=d.site||{},inds=d.industries||[],themes=d.themes||[],freeThemes=d.free_themes||[],fullUrl=location.origin+(d.public_path||SC.public_website||('/bot/s/'+SC.slug)),cDom=d.custom_domain||'';
      var escS=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
      var selThemeId=site.theme_id||'royal_obsidian';
      var pkgs=(site.packages||[]).slice();
      var gallery=(site.gallery||[]).slice();
      var videos=(site.videos||[]).slice();
      var clients=(site.client_albums||site.clients||[]).slice();
      var customThemeJson=site.custom_theme_json||'';
      var customHtml=site.custom_html||'';
      var customBtns=(site.custom_buttons||[]).slice();
      body.innerHTML=
        '<div style="background:#f0fdf4;border:1px solid #86efac;border-radius:12px;padding:12px;margin-bottom:12px">'+
          (cDom?('<div style="margin-bottom:8px;padding:6px 10px;background:#fff;border:1px solid #bbf7d0;border-radius:8px"><b style="color:#15803d">Custom Domain Live:</b> <a href="https://'+escS(cDom)+'" target="_blank" style="color:#0f172a;font-weight:800">https://'+escS(cDom)+' &#8599;</a></div>'):'')+
          '<div style="font-weight:800;color:#166534;margin-bottom:4px">Your Live Shareable Website Link:</div>'+
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">'+
            '<input id="wsLinkInp" readonly value="'+escS(fullUrl)+'" style="flex:1;min-width:220px;margin:0;padding:8px 10px;border:1px solid #86efac;border-radius:8px;background:#fff;font-size:12px" onclick="this.select()">'+
            '<button type="button" onclick="navigator.clipboard.writeText(document.getElementById(\\'wsLinkInp\\').value);this.textContent=\\'Copied!\\'" style="background:#059669;color:#fff;padding:8px 12px;border-radius:8px">Copy Link</button>'+
            '<a href="'+escS(fullUrl)+'" target="_blank" style="background:#0f172a;color:#fff;padding:8px 12px;border-radius:8px;text-decoration:none;font-weight:700">Open Live Site &#8599;</a>'+
          '</div>'+
          (site.industry==='frames'?('<div style="margin-top:8px"><a href="'+escS(BASE+'/shop')+'" target="_blank" style="color:#b45309;font-weight:700;font-size:12px">&#128444; Also open Full Storefront (/shop) &#8599;</a></div>'):'')+
        '</div>'+
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;border-bottom:1px solid #e2e8f0;padding-bottom:8px">'+
          '<button type="button" class="wsTabBtn" data-tab="wsPaneTheme" style="background:#0f172a;color:#fff;padding:7px 12px;border-radius:9px;font-weight:700;font-size:12px">&#128081; Themes &amp; Import</button>'+
          '<button type="button" class="wsTabBtn" data-tab="wsPaneDrive" style="background:#f1f5f9;color:#334155;padding:7px 12px;border-radius:9px;font-weight:700;font-size:12px">&#128247; Gallery ('+gallery.length+')</button>'+
          '<button type="button" class="wsTabBtn" data-tab="wsPaneVideos" style="background:#f1f5f9;color:#334155;padding:7px 12px;border-radius:9px;font-weight:700;font-size:12px">&#127916; Videos ('+videos.length+')</button>'+
          '<button type="button" class="wsTabBtn" data-tab="wsPanePkgs" style="background:#f1f5f9;color:#334155;padding:7px 12px;border-radius:9px;font-weight:700;font-size:12px">&#128230; Packages ('+pkgs.length+')</button>'+
        '</div>'+
        '<div id="wsPaneTheme">'+
          '<div style="font-weight:800;font-size:12px;margin-bottom:6px;color:#0f172a">Choose From 8 Royal &amp; Light Themes:</div>'+
          '<div id="wsThemeCards" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;margin-bottom:10px">'+
            themes.map(function(th){
              var sw=(th.preview||['#0A0806','#181410','#D4AF37']);
              var on=(th.id===selThemeId);
              return '<button type="button" class="wsThPick" data-th="'+escS(th.id)+'" style="text-align:left;padding:9px;border-radius:11px;border:2px solid '+(on?'#b45309':'#e2e8f0')+';background:'+(on?'#fffbeb':'#fff')+';cursor:pointer">'+
                '<div style="display:flex;gap:4px;margin-bottom:5px"><span style="width:16px;height:16px;border-radius:50%;background:'+escS(sw[0])+';border:1px solid #cbd5e1"></span><span style="width:16px;height:16px;border-radius:50%;background:'+escS(sw[1])+';border:1px solid #cbd5e1"></span><span style="width:16px;height:16px;border-radius:50%;background:'+escS(sw[2])+'"></span></div>'+
                '<div style="font-weight:800;font-size:11.5px;color:#0f172a;line-height:1.25">'+escS(th.name)+'</div>'+
                '<div style="font-size:10px;color:#64748b;margin-top:2px">'+escS(th.tag||'')+'</div>'+
              '</button>';
            }).join('')+
          '</div>'+
          '<details style="background:#fdf2f8;border:1px solid #fbcfe8;border-radius:10px;padding:9px 11px;margin-bottom:10px">'+
            '<summary style="cursor:pointer;font-weight:800;font-size:12px;color:#9d174d">&#127873; Free Ready Themes Pack ('+freeThemes.length+' Free Apply / Download for Clients)</summary>'+
            '<div style="font-size:11px;color:#831843;margin:6px 0">1-Click apply OR download any theme file (.json) to share/customize free for clients:</div>'+
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px">'+
              freeThemes.map(function(ft){
                var sw=(ft.preview||['#FFF','#EEE','#DB2777']);
                var on=(ft.id===selThemeId);
                return '<div style="padding:8px;border-radius:10px;border:2px solid '+(on?'#db2777':'#fbcfe8')+';background:#fff">'+
                  '<div style="display:flex;gap:4px;margin-bottom:4px"><span style="width:14px;height:14px;border-radius:50%;background:'+escS(sw[0])+';border:1px solid #cbd5e1"></span><span style="width:14px;height:14px;border-radius:50%;background:'+escS(sw[1])+';border:1px solid #cbd5e1"></span><span style="width:14px;height:14px;border-radius:50%;background:'+escS(sw[2])+'"></span></div>'+
                  '<div style="font-weight:800;font-size:11px;color:#0f172a">'+escS(ft.name)+'</div>'+
                  '<div style="font-size:10px;color:#64748b;margin-bottom:6px">'+escS(ft.tag||'')+'</div>'+
                  '<div style="display:flex;gap:5px"><button type="button" class="wsThPick" data-th="'+escS(ft.id)+'" style="background:#db2777;color:#fff;padding:4px 8px;border-radius:6px;font-size:10.5px;border:0;cursor:pointer">Apply</button><button type="button" class="wsFtDl" data-ft="'+escS(ft.id)+'" style="background:#f1f5f9;color:#0f172a;padding:4px 8px;border-radius:6px;font-size:10.5px;border:1px solid #cbd5e1;cursor:pointer">Download</button></div>'+
                '</div>';
              }).join('')+
            '</div>'+
          '</details>'+
          '<details style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;margin-bottom:10px">'+
            '<summary style="cursor:pointer;font-weight:800;font-size:12px;color:#7c2d12">&#128194; Load External Theme (.ZIP / .HTML / .CSS / .JSON / URL) &amp; Hero Banner</summary>'+
            '<div style="margin-top:8px">'+
              '<div style="background:#fff;border:1px dashed #cbd5e1;border-radius:9px;padding:9px;margin-bottom:8px">'+
                '<div style="font-size:11.5px;font-weight:700;color:#0f172a;margin-bottom:5px">Upload Any Free Template File (Supports <code>.zip</code>, <code>.html</code>, <code>.htm</code>, <code>.css</code>, <code>.json</code> — e.g. HTML5 UP / BootstrapMade / GitHub):</div>'+
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">'+
                  '<input id="wsThemeFile" type="file" accept=".zip,.html,.htm,.css,.json" style="width:auto;margin:0;padding:4px;font-size:11px">'+
                  '<input id="wsThemeUrl" placeholder="Or paste raw .html / .css / .json URL (https://...)" style="flex:1;min-width:190px;margin:0;padding:6px 9px;font-size:11.5px">'+
                  '<button type="button" id="wsImportUrlBtn" style="background:#0f172a;color:#fde68a;padding:6px 11px;border-radius:7px;font-size:11px;font-weight:700">Fetch URL</button>'+
                '</div>'+
                '<div id="wsExtStatus" style="font-size:11px;margin-top:5px;font-weight:700;color:'+(customHtml?'#059669':'#64748b')+'">'+(customHtml?'Active: Full Custom HTML Template loaded ('+customHtml.length+' chars)':'Using Royal Tabbed Layout (or upload external HTML/CSS/JSON/ZIP above)')+'</div>'+
                (customHtml?'<button type="button" id="wsClearHtmlBtn" style="margin-top:4px;background:#fee2e2;color:#b91c1c;padding:4px 9px;border-radius:6px;font-size:11px">Reset to Royal Built-in Layout</button>':'')+
                '<div id="wsExtEditWrap" style="margin-top:8px;border-top:1px dashed #cbd5e1;padding-top:8px;display:'+(customHtml?'block':'none')+'">'+
                  '<div style="font-size:11px;color:#334155;margin-bottom:4px"><b>Edit External Theme Text / Code:</b> Quick Replace OR edit HTML below (Tokens: <code>{{business_name}}</code>, <code>{{headline}}</code>, <code>{{tagline}}</code>, <code>{{phone}}</code>, <code>{{whatsapp_url}}</code>)</div>'+
                  '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px"><input id="wsHtmlFind" placeholder="Find old text/image URL" style="flex:1;min-width:130px;margin:0;padding:5px 8px;font-size:11px"><input id="wsHtmlRepl" placeholder="Replace with new text/URL" style="flex:1;min-width:130px;margin:0;padding:5px 8px;font-size:11px"><button type="button" id="wsHtmlRepBtn" style="background:#0f172a;color:#fde68a;padding:5px 10px;border-radius:6px;font-size:11px">Replace All</button></div>'+
                  '<textarea id="wsCustomHtml" rows="5" style="font-family:monospace;font-size:11px;margin:0" placeholder="External HTML template code...">'+escS(customHtml)+'</textarea>'+
                '</div>'+
              '</div>'+
              '<div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;align-items:end">'+
                '<div><label>Hero Background Photo URL (Google Drive file link or HTTPS)</label><input id="wsHeroImg" value="'+escS(site.hero_image||'')+'" placeholder="https://drive.google.com/file/d/..."></div>'+
                '<div><label>Accent Color</label><input id="wsAccent" type="color" value="'+escS(site.accent||'#D4AF37')+'" style="height:38px;padding:2px"></div>'+
              '</div>'+
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px"><label style="margin:0">Custom Theme JSON (optional)</label><button type="button" id="wsExportThemeBtn" style="background:#fff;border:1px solid #cbd5e1;padding:3px 9px;border-radius:7px;font-size:11px;color:#0f172a">Load Current Theme Into Editor</button></div>'+
              '<textarea id="wsCustomTheme" rows="2" placeholder="{&quot;name&quot;:&quot;Royal Rose&quot;,&quot;heroBg&quot;:&quot;#1F0910&quot;,&quot;pageBg&quot;:&quot;#FFF9FA&quot;,&quot;accent&quot;:&quot;#BE185D&quot;}" style="font-family:monospace;font-size:11px;margin-top:4px">'+escS(customThemeJson)+'</textarea>'+
              '<label>Extra Custom CSS (optional)</label>'+
              '<textarea id="wsCustomCss" rows="2" placeholder=".hero h1 { letter-spacing: 1px; }" style="font-family:monospace;font-size:11px">'+escS(site.custom_css||'')+'</textarea>'+
            '</div>'+
          '</details>'+
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">'+
            '<div><label>Business Field / Industry</label><select id="wsInd">'+inds.map(function(x){return '<option value="'+escS(x.id)+'"'+(x.id===site.industry?' selected':'')+'>'+escS(x.icon+' '+x.badge)+'</option>'}).join('')+'</select></div>'+
            '<div><label>WhatsApp Booking Number</label><input id="wsPhone" value="'+escS(site.phone||'')+'" placeholder="919876543210"></div>'+
            '<div><label>Website Headline</label><input id="wsHead" value="'+escS(site.headline||'')+'"></div>'+
            '<div><label>Primary Button Text</label><input id="wsCta" value="'+escS(site.cta_label||'')+'"></div>'+
          '</div>'+
          '<label>Subtitle / Offer Pitch</label><input id="wsTag" value="'+escS(site.tagline||'')+'">'+
          '<label>About / Booking Instructions</label><textarea id="wsAbout" rows="2">'+escS(site.about||'')+'</textarea>'+
          '<div style="margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px">'+
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><b style="font-size:12px;color:#0f172a">Action Buttons Under Headline (Max 5 Buttons + Next Action)</b><button type="button" id="wsAddBtnRow" style="background:#0f172a;color:#fde68a;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:700">+ Add Button (Max 5)</button></div>'+
            '<div style="font-size:11px;color:#64748b;margin-bottom:6px">Choose each button label &amp; what happens next when clicked (Open Tab / Info Popup / Booking Form / External URL). Leave empty for default buttons.</div>'+
            '<div id="wsBtnsList"></div>'+
          '</div>'+
        '</div>'+
        '<div id="wsPaneDrive" style="display:none">'+
          '<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-size:12px;color:#78350f">'+
            '<b>&#8377;0 Extra Cost &bull; Up to 60 Named Clients (600 Photos):</b> Set each client Drive folder to <i>Anyone with link &rarr; Viewer</i>. Every client appears as a named Royal Card + Album on your website!'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">'+
            '<div><label>Gallery Tab Name (Editable)</label><input id="wsGalTabLabel" value="'+escS(site.gallery_tab_label||'Gallery')+'" placeholder="Gallery, Our Work..."></div>'+
            '<div><label>Gallery Section Heading</label><input id="wsGalTitle" value="'+escS(site.gallery_title||'Client Stories & Signature Portfolio')+'"></div>'+
            '<div><label>Client / Couple Name *</label><input id="wsDriveAlbum" value="" placeholder="Eg: Karthik &amp; Priya"></div>'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:1fr 2fr auto;gap:8px;align-items:end;margin-top:4px">'+
            '<div><label>Event / Category Tag</label><input id="wsDriveTag" value="Wedding" placeholder="Wedding, Candid..."></div>'+
            '<div><label>Public Google Drive Folder Link (up to 60 photos/client)</label><input id="wsDriveFolder" value="" placeholder="https://drive.google.com/drive/folders/..."></div>'+
            '<div style="display:flex;gap:6px"><select id="wsDriveMode" style="width:auto;margin:0"><option value="replace_album">Add / Update Client</option><option value="merge">Append to Client</option><option value="replace">Replace Entire Gallery</option></select><button type="button" id="wsDriveSyncBtn" style="background:#0f172a;color:#fde68a;padding:9px 14px;border-radius:9px;font-weight:800;white-space:nowrap">&#128260; Add &amp; Sync Client</button></div>'+
          '</div>'+
          '<div id="wsClientsWrap" style="margin:10px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px"></div>'+
          '<label style="margin-top:8px">Or Paste Google Drive Photo Share Links for This Client (one per line, optional &quot;| Caption&quot;)</label>'+
          '<textarea id="wsDriveLinks" rows="2" placeholder="https://drive.google.com/file/d/FILE_ID/view | Royal Mandap Entrance"></textarea>'+
          '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 8px;gap:8px;flex-wrap:wrap">'+
            '<button type="button" id="wsDriveAddLinksBtn" style="background:#b45309;color:#fff;padding:7px 13px;border-radius:8px;font-weight:700;font-size:12px">+ Add Pasted Links to Client</button>'+
            '<button type="button" id="wsGalClearBtn" style="background:#fee2e2;color:#b91c1c;padding:6px 11px;border-radius:8px;font-size:12px">Clear All Photos</button>'+
          '</div>'+
          '<div id="wsDriveMsg" style="font-size:12px;font-weight:700;margin-bottom:8px"></div>'+
          '<div id="wsGalGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;max-height:220px;overflow-y:auto"></div>'+
        '</div>'+
        '<div id="wsPaneVideos" style="display:none">'+
          '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-size:12px;color:#1e3a8a">'+
            '<b>Play Work Videos Directly Inside Your Website (All Industries):</b> Paste Google Drive Video links (<i>Anyone with link &rarr; Viewer</i>), YouTube / Shorts, Vimeo, or MP4 URLs — plays right inside our site without showing Drive links!'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">'+
            '<div><label>Videos Tab Name (Editable)</label><input id="wsVidTabLabel" value="'+escS(site.videos_tab_label||'Videos')+'" placeholder="Videos, Films, Demos..."></div>'+
            '<div><label>Videos Section Heading</label><input id="wsVidTitle" value="'+escS(site.videos_title||'Featured Films & Work Videos')+'"></div>'+
            '<div><label>Category / Industry Tag</label><input id="wsVidCat" value="Highlights" placeholder="Highlights, Product Demo, Tour..."></div>'+
          '</div>'+
          '<label style="margin-top:6px">Sync Public Google Drive Video Folder (optional)</label>'+
          '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
            '<input id="wsVidFolder" placeholder="https://drive.google.com/drive/folders/..." style="flex:1;min-width:220px;margin:0">'+
            '<button type="button" id="wsVidSyncBtn" style="background:#0f172a;color:#fde68a;padding:8px 14px;border-radius:9px;font-weight:800">&#128260; Sync Video Folder</button>'+
          '</div>'+
          '<label style="margin-top:8px">Or Paste Google Drive / YouTube / MP4 Video Links (one per line: <code>URL | Title | Category</code>)</label>'+
          '<textarea id="wsVidLinks" rows="3" placeholder="https://drive.google.com/file/d/VIDEO_ID/view | Pre-Wedding Teaser | Candid&#10;https://youtu.be/VIDEO_ID | Product Demo | Showcase"></textarea>'+
          '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 8px;gap:8px;flex-wrap:wrap">'+
            '<button type="button" id="wsVidAddBtn" style="background:#1d4ed8;color:#fff;padding:7px 13px;border-radius:8px;font-weight:700;font-size:12px">+ Add Videos</button>'+
            '<button type="button" id="wsVidClearBtn" style="background:#fee2e2;color:#b91c1c;padding:6px 11px;border-radius:8px;font-size:12px">Clear All Videos</button>'+
          '</div>'+
          '<div id="wsVidMsg" style="font-size:12px;font-weight:700;margin-bottom:8px"></div>'+
          '<div id="wsVidList" style="display:grid;gap:7px;max-height:210px;overflow-y:auto"></div>'+
        '</div>'+
        '<div id="wsPanePkgs" style="display:none">'+
          '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end;margin-bottom:10px">'+
            '<div><label style="margin-top:0">Packages Tab Name (Editable)</label><input id="wsPkgTabLabel" value="'+escS(site.packages_tab_label||'Packages & Pricing')+'" style="margin-bottom:0"></div>'+
            '<div><button type="button" id="wsClearPkg" style="background:#fee2e2;color:#b91c1c;padding:7px 11px;border-radius:8px;font-size:12px;margin-right:6px">Clear</button><button type="button" id="wsAddPkg" style="background:#0f172a;color:#fde68a;padding:7px 13px;border-radius:8px;font-size:12px;font-weight:700">+ Add Package</button></div>'+
          '</div>'+
          '<div id="wsPkgList" style="max-height:310px;overflow-y:auto"></div>'+
        '</div>'+
        '<div style="display:flex;gap:10px;align-items:center;margin-top:14px;border-top:1px solid #e2e8f0;padding-top:12px">'+
          '<button type="button" id="wsSaveBtn" style="background:#d97706;color:#fff;padding:10px 18px;border-radius:10px;font-weight:800">Save Website Changes</button>'+
          '<span id="wsMsg" style="font-size:12px;font-weight:700"></span>'+
        '</div>';
      document.querySelectorAll('.wsTabBtn').forEach(function(tb){
        tb.onclick=function(){
          document.querySelectorAll('.wsTabBtn').forEach(function(x){x.style.background='#f1f5f9';x.style.color='#334155';});
          tb.style.background='#0f172a';tb.style.color='#fff';
          ['wsPaneTheme','wsPaneDrive','wsPaneVideos','wsPanePkgs'].forEach(function(pid){
            var el=document.getElementById(pid);if(el)el.style.display=(pid===tb.dataset.tab)?'block':'none';
          });
        };
      });
      document.querySelectorAll('.wsThPick').forEach(function(btn){
        btn.onclick=function(){
          selThemeId=btn.dataset.th;
          document.querySelectorAll('.wsThPick').forEach(function(x){
            var on=x.dataset.th===selThemeId;
            x.style.borderColor=on?'#b45309':'#e2e8f0';
            if(x.closest('#wsThemeCards'))x.style.background=on?'#fffbeb':'#fff';
          });
          var found=themes.concat(freeThemes).find(function(t){return t.id===selThemeId});
          if(found&&found.accent){var ac=document.getElementById('wsAccent');if(ac)ac.value=found.accent;}
        };
      });
      document.querySelectorAll('.wsFtDl').forEach(function(btn){
        btn.onclick=function(){
          var ft=freeThemes.find(function(t){return t.id===btn.dataset.ft});
          if(!ft)return;
          var blob=new Blob([JSON.stringify(ft,null,2)],{type:'application/json'});
          var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(ft.id||'theme')+'.json';a.click();
        };
      });
      async function readZipEntries(buf){
        var dv=new DataView(buf),u8=new Uint8Array(buf),files={};
        var eocd=-1;
        for(var p=u8.length-22;p>=Math.max(0,u8.length-65558);p--){if(dv.getUint32(p,true)===0x06054b50){eocd=p;break;}}
        if(eocd<0)throw new Error('Invalid ZIP archive');
        var cnt=dv.getUint16(eocd+10,true),off=dv.getUint32(eocd+16,true);
        for(var i=0;i<cnt;i++){
          if(dv.getUint32(off,true)!==0x02014b50)break;
          var comp=dv.getUint16(off+10,true),cSz=dv.getUint32(off+20,true),nLen=dv.getUint16(off+28,true),exLen=dv.getUint16(off+30,true),cmLen=dv.getUint16(off+32,true),lhOff=dv.getUint32(off+42,true);
          var fname=new TextDecoder().decode(u8.subarray(off+46,off+46+nLen));
          off+=46+nLen+exLen+cmLen;
          if(!/\\.(html?|css|json)$/i.test(fname)||fname.indexOf('__MACOSX')>=0)continue;
          var ln=dv.getUint16(lhOff+26,true),le=dv.getUint16(lhOff+28,true),ds=lhOff+30+ln+le;
          var rawBytes=u8.subarray(ds,ds+cSz),outBytes=rawBytes;
          if(comp===8&&typeof DecompressionStream!=='undefined'){
            var st=new Blob([rawBytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            outBytes=new Uint8Array(await new Response(st).arrayBuffer());
          }else if(comp!==0){continue;}
          files[fname]=new TextDecoder().decode(outBytes);
        }
        return files;
      }
      function applyImportedTheme(resObj,label){
        var stEl=document.getElementById('wsExtStatus');
        if(resObj.custom_theme){
          document.getElementById('wsCustomTheme').value=JSON.stringify(resObj.custom_theme,null,2);
          if(stEl){stEl.style.color='#059669';stEl.textContent='Loaded JSON theme: '+label+' (Click Save Website Changes)';}
        }else if(resObj.custom_html){
          customHtml=resObj.custom_html;
          var hBox=document.getElementById('wsCustomHtml'),hWrap=document.getElementById('wsExtEditWrap');
          if(hBox)hBox.value=customHtml;
          if(hWrap)hWrap.style.display='block';
          if(stEl){stEl.style.color='#059669';stEl.textContent='Loaded HTML template: '+label+' ('+customHtml.length+' chars — Edit below & Save)';}
        }else if(resObj.custom_css){
          document.getElementById('wsCustomCss').value=resObj.custom_css;
          if(stEl){stEl.style.color='#059669';stEl.textContent='Loaded CSS stylesheet: '+label+' (Click Save Website Changes)';}
        }
      }
      document.getElementById('wsThemeFile').onchange=async function(ev){
        var f=ev.target.files&&ev.target.files[0];if(!f)return;
        var stEl=document.getElementById('wsExtStatus');
        try{
          if(/\\.zip$/i.test(f.name)){
            var map=await readZipEntries(await f.arrayBuffer());
            var keys=Object.keys(map);
            var idxKey=keys.find(function(k){return /(^|\\/)index\\.html?$/i.test(k)})||keys.find(function(k){return /\\.html?$/i.test(k)});
            var cssText=keys.filter(function(k){return /\\.css$/i.test(k)}).map(function(k){return map[k]}).join('\\n').slice(0,6000);
            var jsonKey=keys.find(function(k){return /\\.json$/i.test(k)});
            if(idxKey){
              var htmlOut=map[idxKey];
              if(cssText)document.getElementById('wsCustomCss').value=cssText;
              applyImportedTheme({custom_html:htmlOut},f.name+' -> '+idxKey);
            }else if(jsonKey){
              applyImportedTheme({custom_theme:JSON.parse(map[jsonKey])},jsonKey);
            }else if(cssText){
              applyImportedTheme({custom_css:cssText},f.name);
            }else{throw new Error('No index.html, .css or .json found in ZIP');}
          }else{
            var txt=await f.text();
            if(/\\.json$/i.test(f.name))applyImportedTheme({custom_theme:JSON.parse(txt)},f.name);
            else if(/\\.html?$/i.test(f.name))applyImportedTheme({custom_html:txt},f.name);
            else applyImportedTheme({custom_css:txt},f.name);
          }
        }catch(ex){if(stEl){stEl.style.color='#b91c1c';stEl.textContent=ex.message||'Import error';}}
      };
      document.getElementById('wsImportUrlBtn').onclick=async function(){
        var u=document.getElementById('wsThemeUrl').value.trim(),stEl=document.getElementById('wsExtStatus');
        if(!u)return;
        if(stEl){stEl.style.color='#475569';stEl.textContent='Fetching external theme...';}
        try{
          var ir=await window.__pvOrigFetch(BASE+'/api/saas/website/import-theme',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({url:u})});
          var idata=await ir.json().catch(function(){return {}});
          if(!ir.ok)throw new Error(idata.error||'Failed to fetch');
          applyImportedTheme(idata,u);
        }catch(ex){if(stEl){stEl.style.color='#b91c1c';stEl.textContent=ex.message||'Fetch error';}}
      };
      var clrBtn=document.getElementById('wsClearHtmlBtn');
      if(clrBtn)clrBtn.onclick=function(){customHtml='';var hBox=document.getElementById('wsCustomHtml'),hWrap=document.getElementById('wsExtEditWrap');if(hBox)hBox.value='';if(hWrap)hWrap.style.display='none';var stEl=document.getElementById('wsExtStatus');if(stEl)stEl.textContent='Cleared custom HTML (Click Save Website Changes)';clrBtn.style.display='none';};
      var repBtn=document.getElementById('wsHtmlRepBtn');
      if(repBtn)repBtn.onclick=function(){
        var f=document.getElementById('wsHtmlFind').value,r=document.getElementById('wsHtmlRepl').value,hb=document.getElementById('wsCustomHtml');
        if(!f||!hb)return;
        hb.value=hb.value.split(f).join(r);customHtml=hb.value;
        var stEl=document.getElementById('wsExtStatus');if(stEl){stEl.style.color='#059669';stEl.textContent='Replaced inside External HTML (Click Save Website Changes)';}
      };
      function renderBtnsAdmin(){
        var el=document.getElementById('wsBtnsList'),addB=document.getElementById('wsAddBtnRow');if(!el)return;
        if(addB)addB.disabled=(customBtns.length>=5);
        if(!customBtns.length){el.innerHTML='<div style="font-size:11px;color:#64748b">Default buttons active (Packages &amp; Pricing, Gallery, Videos). Click + Add Button above to customize up to 5 buttons.</div>';return;}
        el.innerHTML=customBtns.map(function(b,i){
          var showTarget=(b.action==='popup'||b.action==='url'),showDet=(b.action==='popup');
          return '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:7px;margin-bottom:6px">'+
            '<div style="display:grid;grid-template-columns:1.5fr 1fr 1.6fr auto;gap:6px;align-items:center">'+
              '<input data-bk="label" data-bi="'+i+'" value="'+escS(b.label||'')+'" placeholder="Button Label (e.g. Packages)" style="margin:0;padding:5px 7px;font-size:12px">'+
              '<select data-bk="style" data-bi="'+i+'" style="margin:0;padding:5px;font-size:12px"><option value="primary"'+(b.style==='primary'?' selected':'')+'>Primary Color</option><option value="outline"'+(b.style!=='primary'?' selected':'')+'>Outline</option></select>'+
              '<select data-bk="action" data-bi="'+i+'" style="margin:0;padding:5px;font-size:12px">'+
                '<option value="tab_packages"'+(b.action==='tab_packages'?' selected':'')+'>Next: Open Packages Tab</option>'+
                '<option value="tab_gallery"'+(b.action==='tab_gallery'?' selected':'')+'>Next: Open Gallery Tab</option>'+
                '<option value="tab_videos"'+(b.action==='tab_videos'?' selected':'')+'>Next: Open Videos Tab</option>'+
                '<option value="book"'+(b.action==='book'?' selected':'')+'>Next: Open Booking Form</option>'+
                '<option value="popup"'+(b.action==='popup'?' selected':'')+'>Next: Show Info Popup Page</option>'+
                '<option value="url"'+(b.action==='url'?' selected':'')+'>Next: Open External / WA URL</option>'+
              '</select>'+
              '<button type="button" data-brm="'+i+'" style="background:#fee2e2;color:#b91c1c;padding:4px 8px;border-radius:6px;border:0;cursor:pointer">&times;</button>'+
            '</div>'+
            (showTarget?('<input data-bk="target" data-bi="'+i+'" value="'+escS(b.target||'')+'" placeholder="'+(b.action==='url'?'https://... URL':'Popup Heading (e.g. Special Studio Offer)')+'" style="margin:5px 0 0;padding:5px 7px;font-size:12px">'):'')+
            (showDet?('<textarea data-bk="detail" data-bi="'+i+'" rows="2" placeholder="Popup details / next step instructions shown to visitor..." style="margin:5px 0 0;padding:5px 7px;font-size:11.5px">'+escS(b.detail||'')+'</textarea>'):'')+
          '</div>';
        }).join('');
      }
      renderBtnsAdmin();
      document.getElementById('wsBtnsList').addEventListener('input',function(ev){
        var i=ev.target.getAttribute('data-bi'),k=ev.target.getAttribute('data-bk');
        if(i!==null&&k&&customBtns[i])customBtns[i][k]=ev.target.value;
      });
      document.getElementById('wsBtnsList').addEventListener('change',function(ev){
        var i=ev.target.getAttribute('data-bi'),k=ev.target.getAttribute('data-bk');
        if(i!==null&&k==='action'&&customBtns[i]){customBtns[i].action=ev.target.value;renderBtnsAdmin();}
      });
      document.getElementById('wsBtnsList').addEventListener('click',function(ev){
        var rm=ev.target.getAttribute('data-brm');
        if(rm!==null){customBtns.splice(Number(rm),1);renderBtnsAdmin();}
      });
      document.getElementById('wsAddBtnRow').onclick=function(){
        if(customBtns.length>=5)return;
        customBtns.push({label:'New Button',style:customBtns.length===0?'primary':'outline',action:'tab_packages',target:'',detail:''});
        renderBtnsAdmin();
      };
      document.getElementById('wsExportThemeBtn').onclick=function(){
        var found=themes.concat(freeThemes).find(function(t){return t.id===selThemeId})||themes[0]||{};
        document.getElementById('wsCustomTheme').value=JSON.stringify({name:found.name||'Custom',heroLight:Boolean(found.heroLight),heroBg:found.heroBg,pageBg:found.pageBg,surface:found.surface,cardBg:found.cardBg,accent:found.accent,ink:found.ink,muted:found.muted,dark:found.dark},null,2);
      };
      function renderClientsAdmin(){
        var cw=document.getElementById('wsClientsWrap');if(!cw)return;
        if(!clients.length){cw.innerHTML='<div style="font-size:11.5px;color:#64748b">No client albums added yet. Enter a <b>Client / Couple Name</b> + Drive Folder Link above to add 10–60+ clients with zero extra cost!</div>';return;}
        cw.innerHTML='<div style="font-weight:800;font-size:11.5px;margin-bottom:6px;color:#0f172a">Added Client Portfolios ('+clients.length+' / 60):</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;max-height:110px;overflow-y:auto">'+
            clients.map(function(c,idx){
              var cnt=gallery.filter(function(g){return (g.album||'').toLowerCase()===(c.name||'').toLowerCase()}).length;
              return '<span style="display:inline-flex;align-items:center;gap:5px;background:#fff;border:1px solid #cbd5e1;border-radius:99px;padding:3px 9px;font-size:11px">'+
                '<b>'+escS(c.name)+'</b> <span style="color:#64748b">('+escS(c.tag||'Wedding')+' • '+cnt+')</span>'+
                (c.folder_url?('<button type="button" data-csync="'+idx+'" title="Re-sync folder" style="background:#eff6ff;color:#1d4ed8;border:0;border-radius:99px;padding:1px 6px;font-size:10px;cursor:pointer">&#8635;</button>'):'')+
                '<button type="button" data-crm="'+idx+'" title="Remove client" style="background:#fee2e2;color:#b91c1c;border:0;border-radius:99px;width:16px;height:16px;font-size:11px;line-height:1;padding:0;cursor:pointer">&times;</button>'+
              '</span>';
            }).join('')+
          '</div>';
      }
      renderClientsAdmin();
      document.getElementById('wsClientsWrap').addEventListener('click',function(ev){
        var rm=ev.target.getAttribute('data-crm'),sy=ev.target.getAttribute('data-csync');
        if(rm!==null){
          var rem=clients[Number(rm)];
          if(rem&&confirm('Remove client "'+rem.name+'" and its photos?')){
            var nm=(rem.name||'').toLowerCase();
            clients.splice(Number(rm),1);
            gallery=gallery.filter(function(g){return (g.album||'').toLowerCase()!==nm});
            renderClientsAdmin();renderGalAdmin();
          }
        }else if(sy!==null){
          var c=clients[Number(sy)];
          if(c){
            document.getElementById('wsDriveAlbum').value=c.name||'';
            document.getElementById('wsDriveTag').value=c.tag||'Wedding';
            document.getElementById('wsDriveFolder').value=c.folder_url||'';
            if(c.folder_url)runDriveSync(true);
          }
        }
      });
      function renderGalAdmin(){
        var el=document.getElementById('wsGalGrid');if(!el)return;
        if(!gallery.length){el.innerHTML='<div style="grid-column:1/-1;color:#64748b;font-size:12px">No photos added yet. Sync a public Google Drive folder or paste Drive file links above!</div>';return;}
        el.innerHTML=gallery.slice(0,120).map(function(g,idx){
          return '<div style="position:relative;border-radius:9px;overflow:hidden;border:1px solid #cbd5e1;aspect-ratio:1;background:#0f172a">'+
            '<img src="'+escS(g.thumb||g.url)+'" data-fb="'+escS(g.fallback||'')+'" referrerpolicy="no-referrer" onerror="if(!this.dataset.t&&this.dataset.fb){this.dataset.t=1;this.src=this.dataset.fb}" style="width:100%;height:100%;object-fit:cover;display:block">'+
            '<span style="position:absolute;left:4px;bottom:4px;background:rgba(0,0,0,.72);color:#fff;font-size:9px;padding:1px 5px;border-radius:6px;max-width:74px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+escS(g.album||'Portfolio')+'</span>'+
            '<button type="button" data-grm="'+idx+'" style="position:absolute;top:3px;right:3px;background:rgba(185,28,28,.9);color:#fff;border:0;border-radius:99px;width:20px;height:20px;font-size:12px;line-height:1;padding:0;cursor:pointer">&times;</button>'+
          '</div>';
        }).join('');
      }
      renderGalAdmin();
      document.getElementById('wsGalGrid').addEventListener('click',function(ev){
        var rm=ev.target.getAttribute('data-grm');
        if(rm!==null){gallery.splice(Number(rm),1);renderClientsAdmin();renderGalAdmin();}
      });
      document.getElementById('wsGalClearBtn').onclick=function(){if(confirm('Clear all clients and photos from your website?')){clients=[];gallery=[];renderClientsAdmin();renderGalAdmin();}};
      async function runDriveSync(isFolder){
        var dmsg=document.getElementById('wsDriveMsg');
        var cname=document.getElementById('wsDriveAlbum').value.trim();
        if(!cname){dmsg.style.color='#b91c1c';dmsg.textContent='Please enter Client / Couple Name first (e.g. Karthik & Priya).';return;}
        dmsg.style.color='#475569';dmsg.textContent='Syncing '+cname+' from Google Drive...';
        try{
          var payload={
            folder_url:isFolder?document.getElementById('wsDriveFolder').value.trim():'',
            links_text:isFolder?'':document.getElementById('wsDriveLinks').value.trim(),
            album:cname,
            tag:document.getElementById('wsDriveTag').value.trim()||'Wedding',
            mode:document.getElementById('wsDriveMode').value
          };
          var sr=await window.__pvOrigFetch(BASE+'/api/saas/website/gdrive-sync',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify(payload)});
          var sd=await sr.json().catch(function(){return {}});
          if(!sr.ok)throw new Error(sd.error||'Drive sync failed');
          gallery=(sd.site&&sd.site.gallery)||[];
          clients=(sd.site&&(sd.site.client_albums||sd.site.clients))||[];
          renderClientsAdmin();renderGalAdmin();
          if(isFolder){document.getElementById('wsDriveAlbum').value='';document.getElementById('wsDriveFolder').value='';}
          else document.getElementById('wsDriveLinks').value='';
          dmsg.style.color='#059669';dmsg.textContent='Added '+cname+' ('+Number(sd.added||0)+' photos) • Total '+clients.length+' Clients & '+gallery.length+' Photos live!';
        }catch(ex){dmsg.style.color='#b91c1c';dmsg.textContent=ex.message||'Drive sync error';}
      }
      document.getElementById('wsDriveSyncBtn').onclick=function(){runDriveSync(true);};
      document.getElementById('wsDriveAddLinksBtn').onclick=function(){runDriveSync(false);};
      function renderVidsAdmin(){
        var el=document.getElementById('wsVidList');if(!el)return;
        if(!videos.length){el.innerHTML='<div style="color:#64748b;font-size:12px">No videos added yet. Sync a public Drive Video Folder or paste Drive / YouTube / MP4 links above!</div>';return;}
        el.innerHTML=videos.map(function(v,idx){
          return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border:1px solid #cbd5e1;border-radius:9px;background:#f8fafc;font-size:12px">'+
            '<div><b>'+escS(v.title||'Video')+'</b> <span style="background:#dbeafe;color:#1e40af;padding:1px 7px;border-radius:99px;font-size:10px;margin-left:4px">'+escS(v.category||'Highlights')+'</span> <span style="color:#64748b;font-size:11px">('+escS(v.kind||'gdrive')+')</span></div>'+
            '<button type="button" data-vrm="'+idx+'" style="background:#fee2e2;color:#b91c1c;border:0;border-radius:7px;padding:3px 8px;cursor:pointer">&times;</button>'+
          '</div>';
        }).join('');
      }
      renderVidsAdmin();
      document.getElementById('wsVidList').addEventListener('click',function(ev){
        var rm=ev.target.getAttribute('data-vrm');
        if(rm!==null){videos.splice(Number(rm),1);renderVidsAdmin();}
      });
      document.getElementById('wsVidClearBtn').onclick=function(){if(confirm('Clear all videos from your website?')){videos=[];renderVidsAdmin();}};
      async function runVidSync(isFolder){
        var vmsg=document.getElementById('wsVidMsg');
        vmsg.style.color='#475569';vmsg.textContent='Syncing videos...';
        try{
          var payload={
            media_type:'video',
            folder_url:isFolder?document.getElementById('wsVidFolder').value.trim():'',
            links_text:isFolder?'':document.getElementById('wsVidLinks').value.trim(),
            album:document.getElementById('wsVidCat').value.trim()||'Highlights',
            mode:'merge'
          };
          var sr=await window.__pvOrigFetch(BASE+'/api/saas/website/gdrive-sync',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify(payload)});
          var sd=await sr.json().catch(function(){return {}});
          if(!sr.ok)throw new Error(sd.error||'Video sync failed');
          videos=(sd.site&&sd.site.videos)||[];
          renderVidsAdmin();
          if(isFolder)document.getElementById('wsVidFolder').value='';
          else document.getElementById('wsVidLinks').value='';
          vmsg.style.color='#059669';vmsg.textContent='Added '+Number(sd.added||0)+' video(s) • Total '+videos.length+' live in Videos tab!';
        }catch(ex){vmsg.style.color='#b91c1c';vmsg.textContent=ex.message||'Video sync error';}
      }
      document.getElementById('wsVidSyncBtn').onclick=function(){runVidSync(true);};
      document.getElementById('wsVidAddBtn').onclick=function(){runVidSync(false);};
      function renderPkgs(){
        var el=document.getElementById('wsPkgList');if(!el)return;
        el.innerHTML=pkgs.map(function(p,i){
          var featStr=Array.isArray(p.features)?p.features.join('\\n'):String(p.features||'');
          return '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:9px;margin-bottom:9px;background:#f8fafc">'+
            '<div style="display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:6px;align-items:center">'+
              '<input data-k="name" data-i="'+i+'" value="'+escS(p.name)+'" placeholder="Package Name" style="margin:0;padding:6px 8px">'+
              '<input data-k="price" data-i="'+i+'" value="'+escS(p.price)+'" placeholder="₹9,999" style="margin:0;padding:6px 8px">'+
              '<input data-k="tag" data-i="'+i+'" value="'+escS(p.tag)+'" placeholder="Popular" style="margin:0;padding:6px 8px">'+
              '<button type="button" data-rm="'+i+'" style="background:#fee2e2;color:#b91c1c;padding:6px 9px;border-radius:8px">&times;</button>'+
            '</div>'+
            '<input data-k="desc" data-i="'+i+'" value="'+escS(p.desc)+'" placeholder="Short summary" style="margin:6px 0 0;padding:6px 8px;width:100%">'+
            '<textarea data-k="features" data-i="'+i+'" rows="2" placeholder="What is included? (One point per line, e.g. 4K Highlight Film)" style="margin:6px 0 0;padding:6px 8px;width:100%;font-size:12px">'+escS(featStr)+'</textarea>'+
          '</div>';
        }).join('');
      }
      renderPkgs();
      document.getElementById('wsPkgList').addEventListener('input',function(ev){
        var i=ev.target.getAttribute('data-i'),k=ev.target.getAttribute('data-k');
        if(i!==null&&k&&pkgs[i]){
          if(k==='features')pkgs[i].features=ev.target.value.split(/\\r?\\n/).map(function(s){return s.trim()}).filter(Boolean);
          else pkgs[i][k]=ev.target.value;
        }
      });
      document.getElementById('wsPkgList').addEventListener('click',function(ev){
        var rm=ev.target.getAttribute('data-rm');
        if(rm!==null){pkgs.splice(Number(rm),1);renderPkgs();}
      });
      document.getElementById('wsAddPkg').onclick=function(){pkgs.push({name:'New Package',price:'',tag:'',desc:'',features:[]});renderPkgs();};
      document.getElementById('wsClearPkg').onclick=function(){pkgs=[];renderPkgs();};
      document.getElementById('wsInd').onchange=function(){
        var pick=inds.find(function(x){return x.id===document.getElementById('wsInd').value});
        if(pick&&confirm('Load '+pick.badge+' headline & starter packages?')){
          document.getElementById('wsHead').value=pick.headline;
          document.getElementById('wsTag').value=pick.tagline;
          document.getElementById('wsAbout').value=pick.about;
          document.getElementById('wsCta').value=pick.ctaLabel;
          pkgs=(pick.packages||[]).map(function(x){return Object.assign({},x)});
          renderPkgs();
        }
      };
      document.getElementById('wsSaveBtn').onclick=async function(){
        var msg=document.getElementById('wsMsg');msg.style.color='#475569';msg.textContent='Saving...';
        try{
          var ctRaw=document.getElementById('wsCustomTheme').value.trim();
          var ctObj=undefined;
          if(ctRaw){try{ctObj=JSON.parse(ctRaw);}catch(pe){throw new Error('Custom Theme JSON is invalid');}}
          var sr=await window.__pvOrigFetch(BASE+'/api/saas/website',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({
            theme_id:selThemeId,
            custom_theme:ctObj,
            custom_css:document.getElementById('wsCustomCss').value,
            custom_html:(document.getElementById('wsCustomHtml')?document.getElementById('wsCustomHtml').value:customHtml),
            custom_buttons:customBtns,
            hero_image:document.getElementById('wsHeroImg').value.trim(),
            accent:document.getElementById('wsAccent').value,
            packages_tab_label:document.getElementById('wsPkgTabLabel').value.trim(),
            gallery_tab_label:document.getElementById('wsGalTabLabel').value.trim(),
            videos_tab_label:document.getElementById('wsVidTabLabel').value.trim(),
            gallery_title:document.getElementById('wsGalTitle').value.trim(),
            videos_title:document.getElementById('wsVidTitle').value.trim(),
            gdrive_folder_url:document.getElementById('wsDriveFolder').value.trim(),
            clients:clients.map(function(c){return {name:c.name,tag:c.tag,folder_url:c.folder_url||''};}),
            gallery:gallery,
            videos:videos,
            industry:document.getElementById('wsInd').value,
            phone:document.getElementById('wsPhone').value,
            headline:document.getElementById('wsHead').value,
            tagline:document.getElementById('wsTag').value,
            about:document.getElementById('wsAbout').value,
            cta_label:document.getElementById('wsCta').value,
            packages:pkgs
          })});
          var sd=await sr.json().catch(function(){return {}});
          if(!sr.ok)throw new Error(sd.error||'Failed to save');
          msg.style.color='#059669';msg.textContent='Saved! Open Live Site to view your Royal Website.';
        }catch(ex){msg.style.color='#b91c1c';msg.textContent=ex.message||'Error';}
      };
    }catch(e){
      if(body)body.innerHTML='<div style="color:#b91c1c">'+e.message+'</div>';
    }
  };
  window.saasOpenStoreModal=async function(){
    var old=document.getElementById('saasStoreModal');if(old)old.remove();
    var m=document.createElement('div');
    m.id='saasStoreModal';
    m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto';
    m.innerHTML='<div style="background:#fff;border-radius:18px;padding:22px;max-width:780px;width:100%;max-height:92vh;overflow-y:auto;color:#0f172a;box-shadow:0 24px 55px rgba(0,0,0,.32)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0">&#128279; Connect External Website &amp; Stores (Shopify / WooCommerce / Custom)</h3><button type="button" onclick="this.closest(\\'#saasStoreModal\\').remove()" style="background:#f1f5f9;color:#334155;padding:6px 12px;border-radius:8px">Close</button></div><div id="storeBody" style="font-size:13px;color:#475569">Loading store integrations...</div></div>';
    document.body.appendChild(m);
    var body=document.getElementById('storeBody');
    try{
      var r=await window.__pvOrigFetch(BASE+'/api/saas/store-integrations',{credentials:'same-origin'});
      var d=await r.json();
      if(!r.ok)throw new Error(d.error||'Failed to load integrations');
      var cfg=d.cfg||{},urls=d.urls||{},flows=d.flows||[],tpls=d.templates||[],evs=d.events||[];
      var escS=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
      function evEditor(plat,evKey,title){
        var ev=((cfg[plat]&&cfg[plat].events&&cfg[plat].events[evKey])||{action:'off',text:'',template_name:'',flow_id:0});
        return '<div style="border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:10px;background:#f8fafc">'+
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">'+
            '<b>'+escS(title)+'</b>'+
            '<select class="stAct" data-p="'+plat+'" data-e="'+evKey+'" style="width:auto;margin:0;padding:5px 9px">'+
              '<option value="text"'+(ev.action==='text'?' selected':'')+'>Send WhatsApp Message</option>'+
              '<option value="template"'+(ev.action==='template'?' selected':'')+'>Send Approved Template</option>'+
              '<option value="flow"'+(ev.action==='flow'?' selected':'')+'>Start Automation Flow</option>'+
              '<option value="off"'+(ev.action==='off'?' selected':'')+'>Off (Log Only)</option>'+
            '</select>'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px">'+
            '<div><label style="margin:0 0 3px;font-size:11px">Approved Template (for outside 24h alerts)</label><select class="stTpl" data-p="'+plat+'" data-e="'+evKey+'" style="margin:0;padding:6px"><option value="">-- Optional / Fallback Template --</option>'+tpls.map(function(t){return '<option value="'+escS(t.name)+'"'+(ev.template_name===t.name?' selected':'')+'>'+escS(t.name)+' ('+escS(t.language)+')</option>'}).join('')+'</select></div>'+
            '<div><label style="margin:0 0 3px;font-size:11px">Automation Flow (if Start Flow chosen)</label><select class="stFlow" data-p="'+plat+'" data-e="'+evKey+'" style="margin:0;padding:6px"><option value="0">-- Select Flow --</option>'+flows.map(function(f){return '<option value="'+f.id+'"'+(Number(ev.flow_id)===Number(f.id)?' selected':'')+'>'+escS(f.name)+'</option>'}).join('')+'</select></div>'+
          '</div>'+
          '<textarea class="stTxt" data-p="'+plat+'" data-e="'+evKey+'" rows="2" style="margin:0;font-size:12px" placeholder="WhatsApp message using {{name}}, {{order_id}}, {{items}}, {{total}}, {{tracking_number}}, {{tracking_url}}">'+escS(ev.text||'')+'</textarea>'+
        '</div>';
      }
      body.innerHTML=
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;border-bottom:1px solid #e2e8f0;padding-bottom:8px">'+
          '<button type="button" class="stTab" data-st="stShop" style="background:#0f172a;color:#fff;padding:7px 13px;border-radius:9px;font-weight:700;font-size:12px">&#128717; Shopify</button>'+
          '<button type="button" class="stTab" data-st="stWoo" style="background:#f1f5f9;color:#334155;padding:7px 13px;border-radius:9px;font-weight:700;font-size:12px">&#128722; WooCommerce</button>'+
          '<button type="button" class="stTab" data-st="stCust" style="background:#f1f5f9;color:#334155;padding:7px 13px;border-radius:9px;font-weight:700;font-size:12px">&#128268; Custom Website / API</button>'+
          '<button type="button" class="stTab" data-st="stLogs" style="background:#f1f5f9;color:#334155;padding:7px 13px;border-radius:9px;font-weight:700;font-size:12px">&#128220; Webhook Log ('+evs.length+')</button>'+
        '</div>'+
        '<div id="stShop">'+
          '<div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:10px;margin-bottom:10px">'+
            '<b>Shopify Webhook URL:</b> Paste in <i>Shopify Admin &rarr; Settings &rarr; Notifications &rarr; Webhooks</i> (Order creation / Fulfillment / Checkout creation):'+
            '<div style="display:flex;gap:6px;margin-top:6px"><input readonly id="urlShop" value="'+escS(urls.shopify||'')+'" style="margin:0;flex:1;font-size:11px" onclick="this.select()"><button type="button" onclick="navigator.clipboard.writeText(document.getElementById(\\'urlShop\\').value);this.textContent=\\'Copied!\\'" style="background:#059669;color:#fff;padding:6px 11px;border-radius:8px">Copy</button></div>'+
            '<label style="margin:6px 0 3px;font-size:11px">Optional Shopify Signing Secret (for HMAC verification)</label><input id="secShop" value="'+escS((cfg.shopify&&cfg.shopify.webhook_secret)||'')+'" placeholder="Paste Shopify webhook secret (optional)" style="margin:0;font-size:12px">'+
          '</div>'+
          evEditor('shopify','order_create','New Shopify Order (orders/create)')+
          evEditor('shopify','order_fulfilled','Order Shipped / Tracking (orders/fulfilled)')+
          evEditor('shopify','checkout_abandoned','Abandoned Checkout Follow-up (checkouts/create)')+
        '</div>'+
        '<div id="stWoo" style="display:none">'+
          '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px;margin-bottom:10px">'+
            '<b>WooCommerce Webhook URL:</b> Paste in <i>WooCommerce &rarr; Settings &rarr; Advanced &rarr; Webhooks</i> (Topic: Order created / Order updated):'+
            '<div style="display:flex;gap:6px;margin-top:6px"><input readonly id="urlWoo" value="'+escS(urls.woocommerce||'')+'" style="margin:0;flex:1;font-size:11px" onclick="this.select()"><button type="button" onclick="navigator.clipboard.writeText(document.getElementById(\\'urlWoo\\').value);this.textContent=\\'Copied!\\'" style="background:#1d4ed8;color:#fff;padding:6px 11px;border-radius:8px">Copy</button></div>'+
            '<label style="margin:6px 0 3px;font-size:11px">Optional WooCommerce Secret</label><input id="secWoo" value="'+escS((cfg.woocommerce&&cfg.woocommerce.webhook_secret)||'')+'" placeholder="Paste WooCommerce webhook secret (optional)" style="margin:0;font-size:12px">'+
          '</div>'+
          evEditor('woocommerce','order_created','New WooCommerce Order (order.created)')+
          evEditor('woocommerce','order_completed','Order Status / Tracking Update (order.updated)')+
        '</div>'+
        '<div id="stCust" style="display:none">'+
          '<div style="background:#fefce8;border:1px solid #fde047;border-radius:10px;padding:10px;margin-bottom:10px">'+
            '<b>Custom Website / Elementor / React / Pabbly JSON Webhook URL:</b>'+
            '<div style="display:flex;gap:6px;margin-top:6px"><input readonly id="urlCust" value="'+escS(urls.custom||'')+'" style="margin:0;flex:1;font-size:11px" onclick="this.select()"><button type="button" onclick="navigator.clipboard.writeText(document.getElementById(\\'urlCust\\').value);this.textContent=\\'Copied!\\'" style="background:#b45309;color:#fff;padding:6px 11px;border-radius:8px">Copy</button></div>'+
            '<pre style="background:#0f172a;color:#e2e8f0;padding:8px 10px;border-radius:8px;font-size:11px;overflow-x:auto;margin:8px 0 0">POST body JSON: {"phone":"919876543210","name":"Karthik","order_id":"ORD-101","items":"Gold Pack","total":"Rs 1,999"}</pre>'+
          '</div>'+
          evEditor('custom','lead_or_order','Custom Website Lead / Order Trigger')+
        '</div>'+
        '<div id="stLogs" style="display:none">'+
          (evs.length?('<div style="max-height:260px;overflow-y:auto"><table style="width:100%;border-collapse:collapse;font-size:11.5px"><thead><tr style="background:#f1f5f9;text-align:left"><th style="padding:6px">Platform</th><th style="padding:6px">Event</th><th style="padding:6px">Customer</th><th style="padding:6px">Order</th><th style="padding:6px">Result</th></tr></thead><tbody>'+evs.map(function(e){return '<tr style="border-bottom:1px solid #e2e8f0"><td style="padding:6px"><b>'+escS(e.platform)+'</b></td><td style="padding:6px">'+escS(e.event_name)+'</td><td style="padding:6px">'+escS(e.customer_name||'')+' '+escS(e.customer_phone||'')+'</td><td style="padding:6px">'+escS(e.order_ref||'')+' '+escS(e.amount||'')+'</td><td style="padding:6px">'+escS(e.status)+' — '+escS(e.detail||'')+'</td></tr>'}).join('')+'</tbody></table></div>'):'<div style="padding:18px;text-align:center;color:#64748b">No external webhook events yet. Click Test Webhook below to simulate one!</div>')+
        '</div>'+
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;border-top:1px solid #e2e8f0;padding-top:12px">'+
          '<div style="display:flex;gap:6px;align-items:center"><input id="stTestPhone" value="'+escS(SC.phone||'')+'" placeholder="Test WhatsApp 9198..." style="margin:0;width:155px;padding:7px 9px;font-size:12px"><button type="button" id="stTestBtn" style="background:#0f172a;color:#fde68a;padding:8px 12px;border-radius:9px;font-size:12px;font-weight:700">&#9889; Test Order Webhook</button></div>'+
          '<div style="display:flex;gap:8px;align-items:center"><span id="stMsg" style="font-size:12px;font-weight:700"></span><button type="button" id="stSaveBtn" style="background:#d97706;color:#fff;padding:9px 16px;border-radius:10px;font-weight:800">Save Store Automations</button></div>'+
        '</div>';
      var activePlat='shopify';
      document.querySelectorAll('.stTab').forEach(function(tb){
        tb.onclick=function(){
          document.querySelectorAll('.stTab').forEach(function(x){x.style.background='#f1f5f9';x.style.color='#334155';});
          tb.style.background='#0f172a';tb.style.color='#fff';
          if(tb.dataset.st==='stShop')activePlat='shopify';
          else if(tb.dataset.st==='stWoo')activePlat='woocommerce';
          else if(tb.dataset.st==='stCust')activePlat='custom';
          ['stShop','stWoo','stCust','stLogs'].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display=(id===tb.dataset.st)?'block':'none';});
        };
      });
      function collectStorePayload(){
        var out={shopify:{enabled:true,webhook_secret:document.getElementById('secShop').value.trim(),events:{}},woocommerce:{enabled:true,webhook_secret:document.getElementById('secWoo').value.trim(),events:{}},custom:{enabled:true,events:{}}};
        document.querySelectorAll('.stAct').forEach(function(el){
          var p=el.dataset.p,e=el.dataset.e;
          var tplEl=document.querySelector('.stTpl[data-p="'+p+'"][data-e="'+e+'"]');
          var flEl=document.querySelector('.stFlow[data-p="'+p+'"][data-e="'+e+'"]');
          var txEl=document.querySelector('.stTxt[data-p="'+p+'"][data-e="'+e+'"]');
          out[p].events[e]={action:el.value,template_name:tplEl?tplEl.value:'',flow_id:flEl?Number(flEl.value||0):0,text:txEl?txEl.value:''};
        });
        return out;
      }
      document.getElementById('stSaveBtn').onclick=async function(){
        var msg=document.getElementById('stMsg');msg.style.color='#475569';msg.textContent='Saving...';
        try{
          var sr=await window.__pvOrigFetch(BASE+'/api/saas/store-integrations',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify(collectStorePayload())});
          var sd=await sr.json().catch(function(){return {}});
          if(!sr.ok)throw new Error(sd.error||'Failed to save');
          msg.style.color='#059669';msg.textContent='Saved store webhooks!';
        }catch(ex){msg.style.color='#b91c1c';msg.textContent=ex.message||'Save failed';}
      };
      document.getElementById('stTestBtn').onclick=async function(){
        var msg=document.getElementById('stMsg');msg.style.color='#475569';msg.textContent='Testing...';
        try{
          await window.__pvOrigFetch(BASE+'/api/saas/store-integrations',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify(collectStorePayload())});
          var tr=await window.__pvOrigFetch(BASE+'/api/saas/store-integrations/test',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({platform:activePlat,phone:document.getElementById('stTestPhone').value.trim()})});
          var td=await tr.json().catch(function(){return {}});
          if(!tr.ok&&!td.detail)throw new Error(td.error||'Test failed');
          msg.style.color=td.ok?'#059669':'#b45309';msg.textContent=td.detail||td.status||'Triggered!';
        }catch(ex){msg.style.color='#b91c1c';msg.textContent=ex.message||'Error';}
      };
    }catch(e){
      if(body)body.innerHTML='<div style="color:#b91c1c">'+e.message+'</div>';
    }
  };
  window.saasOpenCourierModal=async function(){
    var old=document.getElementById('saasCourierModal');if(old)old.remove();
    var m=document.createElement('div');
    m.id='saasCourierModal';
    m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.74);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto';
    m.innerHTML='<div style="background:#fff;border-radius:18px;padding:22px;max-width:900px;width:100%;max-height:92vh;overflow-y:auto;color:#0f172a;box-shadow:0 24px 55px rgba(0,0,0,.32)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap"><h3 style="margin:0">&#128666; Multi-Courier Partner Hub (1-Click Connect)</h3><button type="button" onclick="this.closest(\\'#saasCourierModal\\').remove()" style="background:#f1f5f9;color:#334155;padding:6px 12px;border-radius:8px">Close</button></div><div id="courBody" style="font-size:13px;color:#475569">Loading courier partners...</div></div>';
    document.body.appendChild(m);
    var body=document.getElementById('courBody');
    var escC=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
    async function loadCour(){
      try{
        var r=await window.__pvOrigFetch(BASE+'/api/saas/couriers',{credentials:'same-origin'});
        var d=await r.json();
        if(!r.ok)throw new Error(d.error||'Failed to load couriers');
        var partners=d.partners||[],evs=d.events||[],sc=d.stage_counts||{};
        var activePartner=partners[0]?partners[0].id:'shiprocket';
        var catLbl={aggregator:'Aggregators (25+ Couriers via 1 Connect)',direct:'Direct Carriers (Enterprise / Pan-India)',regional:'South India & Local / Universal'};
        var cats=['aggregator','direct','regional','universal'];
        var tiles=[
          ['Picked / Manifested',(Number(sc.manifested||0)+Number(sc.picked_up||0)),'#0f172a','#f1f5f9'],
          ['In Transit',Number(sc.in_transit||0),'#1d4ed8','#eff6ff'],
          ['Out for Delivery',Number(sc.out_for_delivery||0),'#047857','#ecfdf5'],
          ['NDR / Hold Alert',Number(sc.ndr||0),'#b91c1c','#fef2f2'],
          ['Delivered',Number(sc.delivered||0),'#059669','#ecfdf5'],
          ['RTO Returning',Number(sc.rto||0),'#b45309','#fffbeb']
        ].map(function(x){
          return '<div style="background:'+x[3]+';border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px"><div style="font-size:11px;color:#475569;font-weight:700">'+x[0]+'</div><div style="font-size:20px;font-weight:900;color:'+x[2]+'">'+x[1]+'</div></div>';
        }).join('');
        body.innerHTML=
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin-bottom:12px">'+tiles+'</div>'+
          '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">'+
            '<b style="font-size:12px">Quick AWB Lookup:</b>'+
            '<select id="courLookPlat" style="width:auto;margin:0;padding:6px 8px;font-size:12px">'+partners.map(function(p){return '<option value="'+escC(p.id)+'">'+escC(p.name)+'</option>'}).join('')+'</select>'+
            '<input id="courLookAwb" placeholder="Enter AWB / Waybill number..." style="flex:1;min-width:170px;margin:0;padding:6px 9px;font-size:12px">'+
            '<button type="button" id="courLookBtn" style="background:#0f172a;color:#fff;padding:7px 12px;border-radius:8px;font-size:12px">Track Now</button>'+
            '<span id="courLookOut" style="font-size:12px;font-weight:700;width:100%"></span>'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:280px 1fr;gap:14px;align-items:start" id="courGrid">'+
            '<div id="courList" style="max-height:420px;overflow-y:auto;padding-right:4px"></div>'+
            '<div id="courCfgPane" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px"></div>'+
          '</div>'+
          '<details style="margin-top:12px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:9px 12px"><summary style="cursor:pointer;font-weight:800;font-size:12px;color:#0f172a">Recent Courier Webhook &amp; WhatsApp Alerts ('+evs.length+')</summary>'+
            (evs.length?('<div style="max-height:200px;overflow-y:auto;margin-top:8px"><table style="width:100%;border-collapse:collapse;font-size:11px"><thead><tr style="background:#f1f5f9"><th style="padding:5px">Carrier</th><th style="padding:5px">AWB</th><th style="padding:5px">Stage</th><th style="padding:5px">Customer</th><th style="padding:5px">WhatsApp</th></tr></thead><tbody>'+evs.map(function(e){return '<tr style="border-bottom:1px solid #e2e8f0"><td style="padding:5px"><b>'+escC(e.sub_carrier||e.partner_id)+'</b></td><td style="padding:5px"><code>'+escC(e.awb||'-')+'</code></td><td style="padding:5px">'+escC(e.norm_status)+'</td><td style="padding:5px">'+escC(e.customer_name||'')+' '+escC(e.customer_phone||'')+'</td><td style="padding:5px">'+escC(e.notify_status||'')+'</td></tr>'}).join('')+'</tbody></table></div>'):'<div class="muted" style="margin-top:6px">No courier updates logged yet. Connect a partner or click Test WhatsApp Alert below.</div>')+
          '</details>';
        function renderPartnerList(){
          var listEl=document.getElementById('courList');
          if(!listEl)return;
          listEl.innerHTML=partners.map(function(p){
            var c=p.connection||{};
            var on=(p.id===activePartner);
            var stBadge=c.enabled?(c.last_test_ok?'<span style="color:#059669;font-size:10px;font-weight:800">&#9679; Connected</span>':'<span style="color:#d97706;font-size:10px;font-weight:800">&#9679; Enabled</span>'):'<span style="color:#94a3b8;font-size:10px">Not set</span>';
            return '<button type="button" class="courPickBtn" data-pid="'+escC(p.id)+'" style="width:100%;text-align:left;padding:9px 10px;margin-bottom:6px;border-radius:10px;border:2px solid '+(on?'#059669':'#e2e8f0')+';background:'+(on?'#ecfdf5':'#fff')+';color:#0f172a;display:flex;justify-content:space-between;align-items:center;gap:6px;cursor:pointer">'+
              '<div><div style="font-weight:800;font-size:12.5px">'+escC(p.name)+'</div><div style="font-size:10px;color:#64748b">'+escC(p.badge)+'</div></div>'+
              '<div>'+stBadge+'</div>'+
            '</button>';
          }).join('');
          listEl.querySelectorAll('.courPickBtn').forEach(function(btn){
            btn.onclick=function(){activePartner=btn.getAttribute('data-pid');renderPartnerList();renderCfgPane();};
          });
        }
        function renderCfgPane(){
          var p=partners.find(function(x){return x.id===activePartner})||partners[0];
          var pane=document.getElementById('courCfgPane');
          if(!p||!pane)return;
          var c=p.connection||{},creds=c.creds_preview||{},an=c.auto_notify||{};
          var stepsHtml=(p.setupSteps||[]).map(function(s,idx){return '<div style="margin:3px 0">'+(idx+1)+'. '+escC(s)+'</div>'}).join('');
          var fieldsHtml=(p.authFields||[]).map(function(f){
            return '<label style="margin:7px 0 3px;font-size:11.5px;font-weight:700;display:block">'+escC(f.label)+'</label>'+
              '<input class="courCredInp" data-fk="'+escC(f.key)+'" type="'+escC(f.type||'text')+'" value="'+escC(creds[f.key]||'')+'" placeholder="'+escC(f.placeholder||'')+'" style="margin:0;padding:7px 9px;font-size:12px">';
          }).join('');
          var stages=[['picked_up','Dispatched / Picked Up'],['in_transit','In Transit Updates'],['out_for_delivery','Out for Delivery (COD/OTP)'],['ndr','Hold / NDR Auto-Rescue'],['delivered','Delivered Confirmation'],['rto','RTO Return Alert']];
          var togglesHtml=stages.map(function(st){
            return '<label style="display:flex;align-items:center;gap:6px;margin:0;font-size:11.5px;font-weight:600;cursor:pointer"><input type="checkbox" class="courNotifCk" data-sk="'+st[0]+'"'+(an[st[0]]?' checked':'')+' style="width:auto;margin:0"><span>'+st[1]+'</span></label>';
          }).join('');
          pane.innerHTML=
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">'+
              '<div><h4 style="margin:0;font-size:16px">'+escC(p.name)+'</h4><div style="font-size:11px;color:#64748b">'+escC(p.badge)+'</div></div>'+
              '<label style="display:flex;align-items:center;gap:6px;margin:0;font-size:12px;font-weight:700"><input id="courEnabledCk" type="checkbox"'+(c.enabled!==false?' checked':'')+' style="width:auto;margin:0"> Partner Active</label>'+
            '</div>'+
            '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;margin-bottom:10px;font-size:11.5px">'+
              '<b>Copy Webhook URL (Paste in '+escC(p.name)+' Panel):</b>'+
              '<div style="display:flex;gap:6px;margin-top:5px"><input id="courWhInp" readonly value="'+escC(p.webhook_url)+'" style="flex:1;margin:0;padding:6px 8px;font-size:11px;background:#f8fafc" onclick="this.select()"><button type="button" id="courCopyWhBtn" style="background:#059669;color:#fff;padding:6px 11px;border-radius:7px;font-size:11px">Copy URL</button></div>'+
              '<div style="margin-top:7px;color:#475569;line-height:1.45"><b>1-Minute Setup Guide:</b>'+stepsHtml+'</div>'+
            '</div>'+
            fieldsHtml+
            '<div style="margin-top:10px;padding-top:8px;border-top:1px solid #e2e8f0"><b style="font-size:11.5px;display:block;margin-bottom:6px">Auto-Send WhatsApp Alerts On:</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+togglesHtml+'</div></div>'+
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center">'+
              '<button type="button" id="courSaveBtn" style="background:#0f172a;color:#fff;padding:8px 14px;border-radius:9px;font-size:12px;font-weight:800">Save Settings</button>'+
              '<button type="button" id="courTestBtn" style="background:#059669;color:#fff;padding:8px 14px;border-radius:9px;font-size:12px;font-weight:800">&#9889; Save &amp; Test API</button>'+
              '<button type="button" id="courSimNdrBtn" style="background:#fff;color:#0f172a;border:1px solid #cbd5e1;padding:7px 11px;border-radius:9px;font-size:11.5px;font-weight:700">Simulate NDR WhatsApp Alert</button>'+
            '</div>'+
            '<div id="courSaveMsg" style="font-size:12px;font-weight:700;margin-top:8px;color:'+(c.last_test_ok?'#059669':'#475569')+'">'+escC(c.last_test_msg||'')+'</div>';
          document.getElementById('courCopyWhBtn').onclick=function(){
            var v=document.getElementById('courWhInp').value;
            navigator.clipboard.writeText(v).then(function(){document.getElementById('courCopyWhBtn').textContent='Copied!';});
          };
          async function doSave(withTest){
            var msgEl=document.getElementById('courSaveMsg');
            msgEl.style.color='#475569';msgEl.textContent=withTest?'Testing connection...':'Saving...';
            var credsOut={};
            document.querySelectorAll('.courCredInp').forEach(function(inp){credsOut[inp.getAttribute('data-fk')]=inp.value;});
            var notifyOut={};
            document.querySelectorAll('.courNotifCk').forEach(function(ck){notifyOut[ck.getAttribute('data-sk')]=ck.checked;});
            try{
              var sr=await window.__pvOrigFetch(BASE+'/api/saas/couriers/save',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({partner_id:p.id,enabled:document.getElementById('courEnabledCk').checked,creds:credsOut,auto_notify:notifyOut,test:withTest})});
              var sd=await sr.json().catch(function(){return {}});
              if(!sr.ok)throw new Error(sd.error||'Failed');
              msgEl.style.color='#059669';msgEl.textContent=sd.last_test_msg||'Connected!';
              await loadCour();
            }catch(ex){msgEl.style.color='#b91c1c';msgEl.textContent=ex.message||'Error';}
          }
          document.getElementById('courSaveBtn').onclick=function(){doSave(false);};
          document.getElementById('courTestBtn').onclick=function(){doSave(true);};
          document.getElementById('courSimNdrBtn').onclick=async function(){
            var ph=prompt('Enter 10-digit WhatsApp number to send test NDR Alert:',SC.phone||'');
            if(!ph)return;
            var msgEl=document.getElementById('courSaveMsg');
            msgEl.style.color='#475569';msgEl.textContent='Sending test NDR alert...';
            try{
              var tr=await window.__pvOrigFetch(BASE+'/api/saas/couriers/test-webhook',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({partner_id:p.id,stage:'ndr',phone:ph})});
              var td=await tr.json().catch(function(){return {}});
              msgEl.style.color=td.ok?'#059669':'#b45309';msgEl.textContent=td.detail||td.status||'Simulated!';
            }catch(ex){msgEl.style.color='#b91c1c';msgEl.textContent=ex.message||'Failed';}
          };
        }
        document.getElementById('courLookBtn').onclick=async function(){
          var awb=document.getElementById('courLookAwb').value.trim();
          var pid=document.getElementById('courLookPlat').value;
          var out=document.getElementById('courLookOut');
          if(!awb){out.style.color='#b91c1c';out.textContent='Enter an AWB number';return;}
          out.style.color='#475569';out.textContent='Tracking...';
          try{
            var r=await window.__pvOrigFetch(BASE+'/api/saas/couriers/track',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({partner_id:pid,awb:awb})});
            var td=await r.json().catch(function(){return {}});
            out.style.color=td.ok?'#059669':'#b91c1c';
            out.innerHTML=(td.detail||'Link Ready')+(td.tracking_url?(' &bull; <a href="'+escC(td.tracking_url)+'" target="_blank" style="color:#059669">Open Live Tracking &#8599;</a>'):'');
          }catch(ex){out.style.color='#b91c1c';out.textContent=ex.message||'Lookup error';}
        };
        renderPartnerList();
        renderCfgPane();
      }catch(e){
        if(body)body.innerHTML='<div style="color:#b91c1c">'+escC(e.message)+'</div>';
      }
    }
    loadCour();
  };
  if(topRight){
    if(SC.tabs&&SC.tabs.tracking!==false){
      var cb=document.createElement('button');
      cb.type='button';
      cb.textContent='\uD83D\uDE9A Couriers';
      cb.style.cssText='background:#ecfdf5;color:#065f46;border:1px solid #6ee7b7;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer;font-weight:700';
      cb.onclick=window.saasOpenCourierModal;
      topRight.prepend(cb);
    }
    if(SC.tabs&&SC.tabs.shopsite!==false){
      var scb=document.createElement('button');
      scb.type='button';
      scb.textContent='\uD83D\uDD17 Store Connect';
      scb.style.cssText='background:#fefce8;color:#854d0e;border:1px solid #fde047;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer;font-weight:700';
      scb.onclick=window.saasOpenStoreModal;
      topRight.prepend(scb);
      var wb=document.createElement('button');
      wb.type='button';
      wb.textContent='\uD83C\uDF10 My Website';
      wb.style.cssText='background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer;font-weight:700';
      wb.onclick=window.saasOpenSiteModal;
      topRight.prepend(wb);
    }
    if(!isApkEnv){
      var ab=document.createElement('button');
      ab.type='button';
      ab.textContent=SC.has_apk?'\uD83D\uDCF2 Android APK':'\uD83D\uDCF2 Mobile App';
      ab.style.cssText='background:#ecfdf5;color:#065f46;border:1px solid #6ee7b7;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer;font-weight:700';
      ab.onclick=window.saasInstallAndroid;
      topRight.prepend(ab);
    }
    var sb=document.createElement('button');
    sb.type='button';
    sb.textContent=tri.isTrial?(tri.locked?('\uD83D\uDD12 '+Number(tri.count||100)+'/'+Number(tri.limit||100)+' Limit — Upgrade to Reply'):('Trial: '+Number(tri.count||0)+'/'+Number(tri.limit||100)+' Customers')):('Plan / AutoPay');
    sb.style.cssText=tri.locked
      ?'background:#b91c1c;color:#fff;border:1px solid #991b1b;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer;font-weight:800'
      :'background:#fef3c7;color:#92400e;border:1px solid #fcd34d;border-radius:20px;padding:6px 12px;font-size:12px;margin-right:8px;cursor:pointer';
    sb.onclick=window.saasOpenSubModal;
    topRight.prepend(sb);
  }
  if(tri.isTrial&&tri.locked){
    var topEl=document.querySelector('.top');
    if(topEl&&topEl.parentNode){
      var ban=document.createElement('div');
      ban.id='saasTrialLockBar';
      ban.style.cssText='background:linear-gradient(90deg,#7c2d12,#b45309);color:#fff;padding:10px 16px;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:2px solid #fde68a';
      ban.innerHTML='<span>&#128274; Free Trial Limit Reached ('+Number(tri.count||100)+'/'+Number(tri.limit||100)+' Unique Customers). New incoming messages still save in Inbox — activate your plan to reply!</span><button type="button" onclick="saasOpenSubModal()" style="background:#fde68a;color:#0f172a;border:0;border-radius:8px;padding:6px 14px;font-size:12px;font-weight:800;cursor:pointer">&#128179; Upgrade &amp; Unlock Replies</button>';
      topEl.parentNode.insertBefore(ban,topEl.nextSibling);
    }
  }
  function saasEnsureSidebarCourier(){
    if(!(SC.tabs&&SC.tabs.tracking!==false))return;
    var nav=document.getElementById('nav');
    if(!nav||document.getElementById('saasNavCourierBtn'))return;
    var nb=document.createElement('button');
    nb.type='button';
    nb.id='saasNavCourierBtn';
    nb.textContent='Courier Partners';
    nb.onclick=window.saasOpenCourierModal;
    var trkBtn=nav.querySelector('button[data-page="tracking"]');
    if(trkBtn&&trkBtn.nextSibling)nav.insertBefore(nb,trkBtn.nextSibling);
    else nav.appendChild(nb);
  }
  saasEnsureSidebarCourier();
  function saasInjectExecutiveExtras(){
    try{
      saasEnsureSidebarCourier();
      var activeNav=document.querySelector('nav button.active');
      var curPg=(document.body&&document.body.dataset&&document.body.dataset.page)||(activeNav&&activeNav.getAttribute('data-page'))||localStorage.getItem('pv_last_page')||'dashboard';
      var contentEl=document.getElementById('content');
      if(!contentEl)return;
      if(curPg!=='dashboard'){var oldEx=document.getElementById('saasExecBar');if(oldEx)oldEx.remove();}
      if(curPg!=='tracking'){var oldTrk=document.getElementById('saasTrkBanner');if(oldTrk)oldTrk.remove();}
      if(curPg==='dashboard'){
        if(document.getElementById('saasExecBar'))return;
        var bar=document.createElement('div');
        bar.id='saasExecBar';
        bar.style.cssText='background:linear-gradient(135deg,#0F172A 0%,#1E293B 100%);color:#fff;border-radius:16px;padding:16px 18px;margin-bottom:16px;border:1px solid #059669;box-shadow:0 8px 24px rgba(15,23,42,.12)';
        var isEcom=(SC.industry==='ecommerce'||SC.industry==='frames'||(SC.tabs&&SC.tabs.tracking!==false));
        bar.innerHTML=
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">'+
            '<div><div style="font-size:11px;font-weight:800;color:#34D399;letter-spacing:.6px;text-transform:uppercase">Executive Quick Launch &bull; '+SC.plan_name+' Suite</div><h3 style="margin:2px 0 0;color:#fff;font-size:18px">'+SC.business_name+' Workspace</h3></div>'+
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span id="saasRoiBadge" style="background:rgba(16,185,129,.18);border:1px solid rgba(52,211,153,.45);color:#6EE7B7;padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800">COD/RTO Saved: ...</span><span id="saasStorBadge" style="background:rgba(255,255,255,.1);border:1px solid rgba(148,163,184,.3);color:#E2E8F0;padding:5px 10px;border-radius:99px;font-size:11px;font-weight:700">Storage: Checking...</span><a href="'+BASE+'/api/saas/export-csv" style="background:rgba(255,255,255,.1);border:1px solid rgba(148,163,184,.3);color:#fff;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;text-decoration:none">&#11015; Export CSV</a><button type="button" onclick="saasOpenSubModal()" style="background:#059669;color:#fff;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700">Webhook &amp; Plan</button></div>'+
          '</div>'+
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px">'+
            '<button type="button" id="exStepNum" style="background:rgba(255,255,255,.07);border:1px solid rgba(148,163,184,.25);color:#fff;text-align:left;padding:10px 12px;border-radius:11px;cursor:pointer"><div style="font-size:11px;color:#34D399;font-weight:800">STEP 1 &bull; WHATSAPP</div><div style="font-size:13px;font-weight:700;margin-top:2px">Connect Meta Number &rarr;</div></button>'+
            '<button type="button" id="exStepFlow" style="background:rgba(255,255,255,.07);border:1px solid rgba(148,163,184,.25);color:#fff;text-align:left;padding:10px 12px;border-radius:11px;cursor:pointer"><div style="font-size:11px;color:#34D399;font-weight:800">STEP 2 &bull; AUTOMATION</div><div style="font-size:13px;font-weight:700;margin-top:2px">Activate Industry Flow &rarr;</div></button>'+
            (isEcom?'<button type="button" id="exStepCour" style="background:rgba(255,255,255,.07);border:1px solid rgba(148,163,184,.25);color:#fff;text-align:left;padding:10px 12px;border-radius:11px;cursor:pointer"><div style="font-size:11px;color:#34D399;font-weight:800">STEP 3 &bull; LOGISTICS</div><div style="font-size:13px;font-weight:700;margin-top:2px">Connect Shiprocket / Delhivery &rarr;</div></button>':'')+
            '<button type="button" id="exStepSite" style="background:rgba(255,255,255,.07);border:1px solid rgba(148,163,184,.25);color:#fff;text-align:left;padding:10px 12px;border-radius:11px;cursor:pointer"><div style="font-size:11px;color:#34D399;font-weight:800">STEP '+(isEcom?4:3)+' &bull; WEBSITE</div><div style="font-size:13px;font-weight:700;margin-top:2px">Publish Branded Site &rarr;</div></button>'+
          '</div>';
        contentEl.prepend(bar);
        var b1=document.getElementById('exStepNum');if(b1)b1.onclick=function(){var nb=document.querySelector('nav button[data-page="numbers"]');if(nb)nb.click();};
        var b2=document.getElementById('exStepFlow');if(b2)b2.onclick=function(){var nb=document.querySelector('nav button[data-page="automations"]');if(nb)nb.click();};
        var b3=document.getElementById('exStepCour');if(b3)b3.onclick=window.saasOpenCourierModal;
        var b4=document.getElementById('exStepSite');if(b4)b4.onclick=window.saasOpenSiteModal;
        window.__pvOrigFetch(BASE+'/api/saas/storage-usage',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(st){
          var sb=document.getElementById('saasStorBadge');
          if(sb&&st&&st.quota_mb){
            var usedMb=Math.round((Number(st.bytes||0)/1048576)*10)/10;
            sb.textContent='Cloud Storage: '+usedMb+' MB / '+Math.round(st.quota_mb/1024*10)/10+' GB ('+Number(st.pct||0)+'%)';
          }
        }).catch(function(){});
        window.__pvOrigFetch(BASE+'/api/saas/roi-stats',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(rv){
          var rb=document.getElementById('saasRoiBadge');
          if(rb&&rv&&rv.estimated_saved_inr!==undefined){
            rb.textContent='COD/RTO Loss Saved: \u20B9'+Number(rv.estimated_saved_inr||0).toLocaleString('en-IN')+(rv.ndr_rescued?(' ('+rv.ndr_rescued+' NDR Rescued)'):'');
          }
        }).catch(function(){});
      }else if(curPg==='tracking'){
        if(document.getElementById('saasTrkBanner'))return;
        var tb=document.createElement('div');
        tb.id='saasTrkBanner';
        tb.style.cssText='background:linear-gradient(135deg,#0F172A,#064E3B);color:#fff;border-radius:14px;padding:14px 18px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border:1px solid #10B981';
        tb.innerHTML='<div><b style="font-size:15px">&#128666; Multi-Courier Auto-Tracking &amp; NDR Rescue</b><div style="font-size:12px;color:#CBD5E1;margin-top:2px">Connect Shiprocket, Delhivery, Shadowfax, Blue Dart, DTDC, ST Courier, India Post &amp; 200+ couriers with instant WhatsApp updates.</div></div><button type="button" id="saasOpenCourBtn" style="background:#10B981;color:#fff;padding:9px 15px;border-radius:9px;font-weight:800;font-size:12.5px">Open Multi-Courier Hub &rarr;</button>';
        contentEl.prepend(tb);
        var ob=document.getElementById('saasOpenCourBtn');if(ob)ob.onclick=window.saasOpenCourierModal;
      }
    }catch(e){}
  }
  var cntNode=document.getElementById('content');
  if(cntNode&&typeof MutationObserver!=='undefined'){
    var obsT=null;
    new MutationObserver(function(){
      clearTimeout(obsT);
      obsT=setTimeout(saasInjectExecutiveExtras,60);
    }).observe(cntNode,{childList:true});
  }
  setTimeout(saasInjectExecutiveExtras,400);
  if(typeof window.page==='function'){
    var prevPgFn=window.page;
    window.page=function(p){
      return Promise.resolve(prevPgFn.call(this,p)).then(function(r){saasInjectExecutiveExtras();return r;});
    };
  }
})();`;
  let out = rawHtml.replace(/<title>[^<]*<\/title>/i, "<title>" + escHtml(tenant.business_name || "DhanvaFlow") + "</title>")
    .replace('<meta name="theme-color" content="#D4A017">', '<meta name="theme-color" content="#0F172A">');
  if (b) {
    out = out.replace('href="/manifest.webmanifest"', 'href="' + b + '/manifest.webmanifest"')
             .replace('href="/icon-192.png?v=2"', 'href="' + b + '/icon-192.png?v=2"')
             .replace('href="/icon-192.png?v=2"', 'href="' + b + '/icon-192.png?v=2"')
             .replace(/href="\/app\.js\?v=/g, 'href="' + b + '/app.js?v=')
             .replace(/src="\/app\.js\?v=/g, 'src="' + b + '/app.js?v=');
  }
  if (out.indexOf("boot();") >= 0) {
    out = out.replace("<head>", "<head>\n" + headScript);
    out = out.replace("boot();", bodyHook + "\nboot();");
  } else {
    const hookScript = "<script>\nwindow.__saasBootHook=function(){\n" + bodyHook + "\n};\n</script>";
    out = out.replace("<head>", "<head>\n" + headScript + "\n" + hookScript);
  }
  return out;
}

function escHtml(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
