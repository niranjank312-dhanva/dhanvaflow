export const INDUSTRY_SITE_PRESETS = {
  wedding: {
    id: "wedding",
    icon: "📸",
    badge: "Wedding & Event Photography Studio",
    headline: "Capturing Your Timeless Moments Forever",
    tagline: "Candid Photography, Cinematic Wedding Films, Pre-Wedding & Baby Shoots crafted with luxury storytelling.",
    about: "Book your Muhurtham or event dates effortlessly. View transparent packages below and check date availability straight on WhatsApp.",
    ctaLabel: "Check Date & Book on WhatsApp",
    dateLabel: "Event / Muhurtham Date",
    detailLabel: "Venue City & Event Details",
    detailPlaceholder: "Eg: Madurai • Morning Muhurtham + Reception",
    bg: "#0B1120",
    cardBg: "#111A2E",
    accent: "#D97706",
    accentSoft: "rgba(217,119,6,0.16)",
    packages: [
      { name: "Signature Wedding + Candid Combo", price: "₹45,000", tag: "Most Popular", desc: "Traditional + Candid coverage, 4K Highlight Reel, edited album & cloud gallery." },
      { name: "Cinematic Pre-Wedding Shoot", price: "₹18,000", tag: "Outdoor / Resort", desc: "1-day couple shoot, drone visuals, 3-minute cinematic teaser & 40+ retouched portraits." },
      { name: "Baby, Maternity & Naming Ceremony", price: "₹9,500", tag: "Family Favorite", desc: "Candid coverage, soft edits & same-week digital delivery." }
    ]
  },
  hotel: {
    id: "hotel",
    icon: "🏨",
    badge: "Hotels, Resorts & Luxury Homestays",
    headline: "Unforgettable Stays & Instant Room Booking",
    tagline: "Spacious rooms, serene views, curated hospitality & zero-commission direct booking tariffs.",
    about: "Select your preferred room category and send your check-in dates for instant room confirmation and best direct rates.",
    ctaLabel: "Check Room Availability",
    dateLabel: "Check-in Date",
    detailLabel: "Nights, Guests & Special Requests",
    detailPlaceholder: "Eg: 2 Nights • 2 Adults, 1 Child • Breakfast needed",
    bg: "#042F2E",
    cardBg: "#0A3F3D",
    accent: "#F59E0B",
    accentSoft: "rgba(245,158,11,0.16)",
    packages: [
      { name: "Deluxe Valley / Garden AC Room", price: "₹2,999 / night", tag: "Best Value", desc: "King bed, high-speed Wi-Fi, morning tea/coffee & complimentary breakfast." },
      { name: "Executive Family Suite", price: "₹4,999 / night", tag: "Up to 4 Guests", desc: "Private balcony, living lounge, smart TV & priority early check-in." },
      { name: "Weekend Private Villa Package", price: "₹6,499 / night", tag: "Resort Special", desc: "2BHK cottage access, bonfire evening, dinner + breakfast included." }
    ]
  },
  coaching: {
    id: "coaching",
    icon: "🎓",
    badge: "Academy, Courses & Live Mentorship",
    headline: "Upgrade Your Skills & Accelerate Your Career",
    tagline: "Practical live cohorts, structured video curriculum & personal mentorship designed for real outcomes.",
    about: "Pick a program below and book your free demo session or reserve your upcoming batch seat directly on WhatsApp.",
    ctaLabel: "Book Free Demo / Reserve Seat",
    dateLabel: "Preferred Batch / Call Date",
    detailLabel: "Your Background & Goal",
    detailPlaceholder: "Eg: Final year student / Working professional looking for weekend batch",
    bg: "#1E1B4B",
    cardBg: "#272362",
    accent: "#F59E0B",
    accentSoft: "rgba(245,158,11,0.16)",
    packages: [
      { name: "Flagship Live Mastery Cohort", price: "₹4,999", tag: "8 Weeks Live", desc: "Weekend live classes, real projects, doubt-clearing & verified certificate." },
      { name: "1-on-1 Personal Mentorship", price: "₹9,999", tag: "Limited Seats", desc: "Weekly personal roadmap calls, portfolio review & career guidance." },
      { name: "Starter Weekend Workshop", price: "₹499", tag: "Beginner Friendly", desc: "2-hour intensive live workshop + downloadable templates & replay access." }
    ]
  },
  clinic: {
    id: "clinic",
    icon: "🏥",
    badge: "Healthcare, Specialists & Dental Care",
    headline: "Trusted Medical Care & Fast Slot Booking",
    tagline: "Experienced specialists, modern diagnostics & minimal waiting times for your entire family.",
    about: "Choose your consultation or treatment type below and book a convenient appointment slot straight on WhatsApp.",
    ctaLabel: "Book Appointment Slot",
    dateLabel: "Preferred Visit Date",
    detailLabel: "Patient Age, Time Slot & Symptoms",
    detailPlaceholder: "Eg: Morning 10:30 AM • Dental checkup / General consultation",
    bg: "#083344",
    cardBg: "#0E455B",
    accent: "#06B6D4",
    accentSoft: "rgba(6,182,212,0.18)",
    packages: [
      { name: "Specialist Doctor Consultation", price: "₹500", tag: "Same-Day Slot", desc: "Detailed 1-on-1 evaluation, digital prescription & follow-up check." },
      { name: "Complete Smile & Dental Care", price: "₹999", tag: "Painless Care", desc: "Ultrasonic scaling, polishing & digital oral health checkup." },
      { name: "Comprehensive Health Checkup", price: "₹1,999", tag: "Full Panel", desc: "Preventive blood tests, vitals screening & specialist report review." }
    ]
  },
  salon: {
    id: "salon",
    icon: "💄",
    badge: "Bridal Studio, Salon & Luxury Spa",
    headline: "Signature Bridal Artistry & Beauty Care",
    tagline: "HD & Airbrush Bridal makeovers, hair styling, skin rituals & pampering spa therapies.",
    about: "Explore our most loved bridal and salon services and reserve your slot or bridal trial instantly on WhatsApp.",
    ctaLabel: "Book Beauty Appointment",
    dateLabel: "Appointment / Event Date",
    detailLabel: "Preferred Time & Service Notes",
    detailPlaceholder: "Eg: Muhurtham morning look • Need saree draping included",
    bg: "#4C0519",
    cardBg: "#640D27",
    accent: "#F59E0B",
    accentSoft: "rgba(245,158,11,0.18)",
    packages: [
      { name: "Luxury HD Bridal Makeover", price: "₹14,999", tag: "Bridal Favorite", desc: "HD/Airbrush makeup, floral hairdo, saree draping & trial consultation." },
      { name: "Hair Spa, Cut & Keratin Gloss", price: "₹1,499", tag: "Top Rated", desc: "Deep nourishment treatment, signature haircut & blow-dry finish." },
      { name: "Radiant Glow Facial Ritual", price: "₹2,499", tag: "60 Mins", desc: "Custom skin analysis, brightening mask & relaxing face massage." }
    ]
  },
  restaurant: {
    id: "restaurant",
    icon: "🍽️",
    badge: "Fresh Kitchen • Dine-In & Delivery",
    headline: "Fresh Flavors Delivered Hot to Your Table",
    tagline: "Chef-crafted meals, family feast combos, party catering & instant table reservations.",
    about: "Pick your favorite meal combo or table booking option below and send your order directly on WhatsApp.",
    ctaLabel: "Order Now / Book Table",
    dateLabel: "Delivery / Table Date",
    detailLabel: "Order Quantity or Guests & Area",
    detailPlaceholder: "Eg: 2 Family Meals delivery to Anna Nagar / Table for 4 at 8 PM",
    bg: "#451A03",
    cardBg: "#5B2406",
    accent: "#EA580C",
    accentSoft: "rgba(234,88,12,0.20)",
    packages: [
      { name: "Signature Family Feast (Serves 4)", price: "₹999", tag: "Bestseller", desc: "Starters, signature mains, breads, dessert & complimentary beverage." },
      { name: "Chef's Executive Combo Box", price: "₹449", tag: "Quick Meal", desc: "Freshly packed hot meal box with gravy, starter & sweet." },
      { name: "Party & Catering Bulk Pack", price: "₹299 / plate", tag: "15+ Pax", desc: "Custom menu curation for birthdays, office lunches & family functions." }
    ]
  },
  realestate: {
    id: "realestate",
    icon: "🏗️",
    badge: "DTCP Plots, Apartments & Luxury Villas",
    headline: "Verified Properties & Prime Investment Locations",
    tagline: "Clear-title residential plots, gated community homes & bank-loan approved projects.",
    about: "Select a project below and schedule a complimentary guided site visit with floor plans & price sheet on WhatsApp.",
    ctaLabel: "Schedule Free Site Visit",
    dateLabel: "Preferred Visit Date",
    detailLabel: "Budget & Location Preference",
    detailPlaceholder: "Eg: ₹25L - ₹45L • Looking for corner plot with bank loan",
    bg: "#0F172A",
    cardBg: "#1E293B",
    accent: "#D97706",
    accentSoft: "rgba(217,119,6,0.18)",
    packages: [
      { name: "Gated Community Villa Plots", price: "₹18.5 Lakhs+", tag: "DTCP & RERA", desc: "Blacktop roads, EB, sweet water, compound wall & 80% bank loan." },
      { name: "Modern 2 BHK & 3 BHK Homes", price: "₹42 Lakhs+", tag: "Ready Soon", desc: "Covered car park, lift, solar power & prime school/highway access." },
      { name: "Independent Luxury Duplex Villa", price: "₹78 Lakhs+", tag: "Corner Units", desc: "Spacious private terrace, modular kitchen & 24/7 security." }
    ]
  },
  ecommerce: {
    id: "ecommerce",
    icon: "🛍️",
    badge: "Official Direct Online Store",
    headline: "Handpicked Quality • Direct Store Prices",
    tagline: "Authentic collections, quick dispatch across India & dedicated WhatsApp order support.",
    about: "Select the product or offer bundle below and place your Cash on Delivery / Prepaid order inquiry in seconds.",
    ctaLabel: "Place Order Inquiry",
    dateLabel: "Expected Delivery / Occasion Date",
    detailLabel: "Size / Color, Quantity & Pincode",
    detailPlaceholder: "Eg: 2 Nos • Pincode 600001 • COD preferred",
    bg: "#111827",
    cardBg: "#1F2937",
    accent: "#D97706",
    accentSoft: "rgba(217,119,6,0.18)",
    packages: [
      { name: "Signature Bestseller Collection", price: "₹1,299", tag: "Trending", desc: "Premium quality material, dispatch in 24 hours & easy tracking." },
      { name: "Festive Value Combo (Pack of 2)", price: "₹1,999", tag: "Save 25%", desc: "Gift-ready packaging with priority express courier included." },
      { name: "Limited Edition Luxury Box", price: "₹2,499", tag: "Top Pick", desc: "Exclusive finish + priority WhatsApp tracking & COD option." }
    ]
  },
  frames: {
    id: "frames",
    icon: "🖼️",
    badge: "Custom Photo Frames & Gift Studio",
    headline: "Turn Your Memories Into Timeless Wall Art",
    tagline: "Museum-grade prints, synthetic wood frames, couple collages & doorstep Cash on Delivery across India.",
    about: "Choose your frame size below, send your order details on WhatsApp, and share your photos right in chat!",
    ctaLabel: "Order Custom Frame",
    dateLabel: "Gift / Delivery Needed By",
    detailLabel: "Frame Size, Photos Count & Pincode",
    detailPlaceholder: "Eg: 18x12 Collage • 8 Photos • Your City & Pincode",
    bg: "#1C1917",
    cardBg: "#292524",
    accent: "#D97706",
    accentSoft: "rgba(217,119,6,0.18)",
    packages: [
      { name: "Standard Photo Frame", price: "Custom Quote", tag: "Single / Couple", desc: "Add your own frame size, finish & pricing in Website Settings." },
      { name: "Collage Designer Frame", price: "Custom Quote", tag: "Popular", desc: "Showcase your custom collage frames with WhatsApp photo intake." },
      { name: "Grand Wall Frame", price: "Custom Quote", tag: "Gift Choice", desc: "Customize sizes, rates & delivery details for your studio." }
    ]
  },
  agency: {
    id: "agency",
    icon: "💼",
    badge: "Digital Growth, Marketing & Consulting",
    headline: "Scale Leads, Revenue & Brand Authority",
    tagline: "Performance Meta & Google Ads, conversion websites, automation funnels & dedicated strategy support.",
    about: "Pick a growth package below and schedule a 1-on-1 discovery call directly with our team on WhatsApp.",
    ctaLabel: "Book Strategy Call",
    dateLabel: "Preferred Call Date",
    detailLabel: "Monthly Ad Budget & Business Goal",
    detailPlaceholder: "Eg: Looking for Meta Ads + WhatsApp lead funnel for D2C brand",
    bg: "#0F172A",
    cardBg: "#1E293B",
    accent: "#6366F1",
    accentSoft: "rgba(99,102,241,0.20)",
    packages: [
      { name: "Monthly Performance Growth Retainer", price: "₹15,000 / mo", tag: "Full Funnel", desc: "Ad creatives, campaign optimization, landing pages & weekly ROI reports." },
      { name: "High-Converting Funnel & Website Setup", price: "₹12,000", tag: "One-Time", desc: "Mobile-first landing site + CRM lead automation + pixel tracking." },
      { name: "1-on-1 Business Growth Audit", price: "₹2,500", tag: "60 Mins", desc: "Complete audit of your ads, offers & sales pipeline with action plan." }
    ]
  }
};

export const WEBSITE_THEMES = {
  royal_obsidian: {
    id: "royal_obsidian",
    name: "Royal Obsidian & Gold",
    tag: "Dark Luxury • Gold Foil",
    preview: ["#0A0806", "#181410", "#D4AF37"],
    dark: true,
    heroBg: "#0A0806",
    pageBg: "#0F0D0A",
    surface: "#181410",
    cardBg: "#1F1A14",
    border: "rgba(212,175,55,0.28)",
    ink: "#FAF6EE",
    muted: "#C7BBA4",
    accent: "#D4AF37",
    accentText: "#14110B",
    accentSoft: "rgba(212,175,55,0.16)",
    tagBg: "rgba(212,175,55,0.15)",
    tagInk: "#FDE68A",
    inputBg: "#120F0C",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  maharani_ivory: {
    id: "maharani_ivory",
    name: "Maharani Ivory & Crimson",
    tag: "Royal Palace • Warm Cream",
    preview: ["#FBF7EF", "#2C0E11", "#991B1B"],
    dark: false,
    heroBg: "#2C0E11",
    pageBg: "#FBF7EF",
    surface: "#FFFDF8",
    cardBg: "#FFFFFF",
    border: "#E6D7BA",
    ink: "#1E1610",
    muted: "#6B5B4A",
    accent: "#991B1B",
    accentText: "#FFFBEB",
    accentSoft: "rgba(212,175,55,0.22)",
    tagBg: "#FEF3C7",
    tagInk: "#92400E",
    inputBg: "#FFFFFF",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  emerald_palace: {
    id: "emerald_palace",
    name: "Emerald Palace & Brass",
    tag: "Botanical Regal • Deep Green",
    preview: ["#042420", "#0E423B", "#EAB308"],
    dark: true,
    heroBg: "#042420",
    pageBg: "#062C27",
    surface: "#0B3832",
    cardBg: "#0E423B",
    border: "rgba(234,179,8,0.30)",
    ink: "#F4FBF8",
    muted: "#A7D3C9",
    accent: "#EAB308",
    accentText: "#05221E",
    accentSoft: "rgba(234,179,8,0.16)",
    tagBg: "rgba(234,179,8,0.16)",
    tagInk: "#FEF08A",
    inputBg: "#05221E",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  midnight_editorial: {
    id: "midnight_editorial",
    name: "Midnight Sapphire Editorial",
    tag: "Vogue Style • Indigo & Platinum",
    preview: ["#080E1E", "#172549", "#60A5FA"],
    dark: true,
    heroBg: "#080E1E",
    pageBg: "#0D152B",
    surface: "#121D3A",
    cardBg: "#172549",
    border: "rgba(148,163,184,0.24)",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#60A5FA",
    accentText: "#081024",
    accentSoft: "rgba(96,165,250,0.18)",
    tagBg: "rgba(96,165,250,0.16)",
    tagInk: "#BFDBFE",
    inputBg: "#0B1224",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  champagne_minimal: {
    id: "champagne_minimal",
    name: "Champagne Silk & Bronze",
    tag: "Light Editorial • Luxury Minimal",
    preview: ["#F7F3EC", "#271F19", "#B45309"],
    dark: false,
    heroBg: "#271F19",
    pageBg: "#F7F3EC",
    surface: "#FFFFFF",
    cardBg: "#FFFDF9",
    border: "#E5DDD0",
    ink: "#1C1917",
    muted: "#78716C",
    accent: "#B45309",
    accentText: "#FFFFFF",
    accentSoft: "rgba(180,83,9,0.18)",
    tagBg: "#FFEDD5",
    tagInk: "#9A3412",
    inputBg: "#FFFFFF",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  pearl_rose_gold: {
    id: "pearl_rose_gold",
    name: "Pearl Ivory & Rose Gold",
    tag: "Light Theme • Bridal Rose Silk",
    preview: ["#FFF7F5", "#FFE4E6", "#BE185D"],
    dark: false,
    heroLight: true,
    heroBg: "#FFF1EE",
    pageBg: "#FFF9F8",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#F5D0CE",
    ink: "#3B0D1D",
    muted: "#7F4D5C",
    accent: "#BE185D",
    accentText: "#FFFFFF",
    accentSoft: "rgba(190,24,93,0.12)",
    tagBg: "#FFE4E6",
    tagInk: "#9D174D",
    inputBg: "#FFFFFF",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  sandalwood_lotus: {
    id: "sandalwood_lotus",
    name: "Sandalwood & Peacock Teal",
    tag: "Light Theme • Heritage Temple",
    preview: ["#FAF4E6", "#E6F4F1", "#0F766E"],
    dark: false,
    heroLight: true,
    heroBg: "#F5EBD4",
    pageBg: "#FCF9F2",
    surface: "#FFFFFF",
    cardBg: "#FFFDF8",
    border: "#E2D5B8",
    ink: "#1E1B16",
    muted: "#645A4A",
    accent: "#0F766E",
    accentText: "#FFFFFF",
    accentSoft: "rgba(15,118,110,0.12)",
    tagBg: "#CCFBF1",
    tagInk: "#115E59",
    inputBg: "#FFFFFF",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  sky_sapphire_light: {
    id: "sky_sapphire_light",
    name: "Cloud White & Royal Blue",
    tag: "Light Theme • Clean Modern Pro",
    preview: ["#F1F5FF", "#DBEAFE", "#1D4ED8"],
    dark: false,
    heroLight: true,
    heroBg: "#EBF2FF",
    pageBg: "#F8FAFC",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#DBEAFE",
    ink: "#0F172A",
    muted: "#475569",
    accent: "#1D4ED8",
    accentText: "#FFFFFF",
    accentSoft: "rgba(29,78,216,0.10)",
    tagBg: "#DBEAFE",
    tagInk: "#1E40AF",
    inputBg: "#FFFFFF",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  }
};

export const COMMUNITY_FREE_THEMES = {
  atelier_noir: {
    id: "atelier_noir",
    name: "Atelier Editorial Noir",
    tag: "Free Pack • Magazine Black & Gold",
    preview: ["#09090B", "#18181B", "#F59E0B"],
    dark: true,
    heroLight: false,
    heroBg: "#09090B",
    pageBg: "#111113",
    surface: "#18181B",
    cardBg: "#1F1F23",
    border: "rgba(245,158,11,0.28)",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#F59E0B",
    accentText: "#09090B",
    accentSoft: "rgba(245,158,11,0.15)",
    tagBg: "rgba(245,158,11,0.18)",
    tagInk: "#FDE68A",
    inputBg: "#09090B",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  floral_pastel_blush: {
    id: "floral_pastel_blush",
    name: "Floral Pastel Blush",
    tag: "Free Light Pack • Soft Rosewater",
    preview: ["#FFF5F7", "#FCE7F3", "#DB2777"],
    dark: false,
    heroLight: true,
    heroBg: "#FDF2F8",
    pageBg: "#FFF9FB",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#FBCFE8",
    ink: "#500724",
    muted: "#9D174D",
    accent: "#DB2777",
    accentText: "#FFFFFF",
    accentSoft: "rgba(219,39,119,0.11)",
    tagBg: "#FCE7F3",
    tagInk: "#9D174D",
    inputBg: "#FFFFFF",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  terracotta_heritage: {
    id: "terracotta_heritage",
    name: "Terracotta Heritage Villa",
    tag: "Free Light Pack • Earthy Clay & Silk",
    preview: ["#FDF4EC", "#FDE8D7", "#C2410C"],
    dark: false,
    heroLight: true,
    heroBg: "#FBEDE2",
    pageBg: "#FFF9F4",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#FED7AA",
    ink: "#291409",
    muted: "#7C2D12",
    accent: "#C2410C",
    accentText: "#FFFFFF",
    accentSoft: "rgba(194,65,12,0.12)",
    tagBg: "#FFEDD5",
    tagInk: "#9A3412",
    inputBg: "#FFFFFF",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  minimal_bento_pro: {
    id: "minimal_bento_pro",
    name: "Minimal Bento Studio",
    tag: "Free Light Pack • Crisp Indigo Tech",
    preview: ["#F5F7FF", "#E0E7FF", "#4F46E5"],
    dark: false,
    heroLight: true,
    heroBg: "#EEF2FF",
    pageBg: "#F8FAFC",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#E0E7FF",
    ink: "#0F172A",
    muted: "#475569",
    accent: "#4F46E5",
    accentText: "#FFFFFF",
    accentSoft: "rgba(79,70,229,0.10)",
    tagBg: "#E0E7FF",
    tagInk: "#3730A3",
    inputBg: "#FFFFFF",
    fontHead: "'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  emerald_botanical_silk: {
    id: "emerald_botanical_silk",
    name: "Botanical Sage & White",
    tag: "Free Light Pack • Clean Mint Silk",
    preview: ["#F0FDF4", "#DCFCE7", "#15803D"],
    dark: false,
    heroLight: true,
    heroBg: "#ECFDF5",
    pageBg: "#F8FEFA",
    surface: "#FFFFFF",
    cardBg: "#FFFFFF",
    border: "#BBF7D0",
    ink: "#052E16",
    muted: "#166534",
    accent: "#15803D",
    accentText: "#FFFFFF",
    accentSoft: "rgba(21,128,61,0.11)",
    tagBg: "#DCFCE7",
    tagInk: "#166534",
    inputBg: "#FFFFFF",
    fontHead: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  crimson_velvet_court: {
    id: "crimson_velvet_court",
    name: "Crimson Velvet Palace",
    tag: "Free Pack • Wine & Royal Gold",
    preview: ["#2A080D", "#450A14", "#FBBF24"],
    dark: true,
    heroLight: false,
    heroBg: "#2A080D",
    pageBg: "#380B13",
    surface: "#47101A",
    cardBg: "#521420",
    border: "rgba(251,191,36,0.32)",
    ink: "#FFF8F0",
    muted: "#F3D2C1",
    accent: "#FBBF24",
    accentText: "#2A080D",
    accentSoft: "rgba(251,191,36,0.18)",
    tagBg: "rgba(251,191,36,0.20)",
    tagInk: "#FDE68A",
    inputBg: "#25060B",
    fontHead: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  }
};

function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function safeColor(v, fallback) {
  const s = String(v || "").trim();
  return /^(#[0-9a-fA-F]{3,8}|rgba?\([0-9.,\s%]+\))$/.test(s) ? s : fallback;
}

function sanitizeCustomCss(css) {
  return String(css || "")
    .replace(/<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, "")
    .replace(/<\s*\/?\s*(?:style|script)[^>]*>?/gi, "")
    .replace(/expression\s*\(/gi, "")
    .replace(/javascript\s*:/gi, "")
    .replace(/@import\b/gi, "")
    .slice(0, 6000);
}

export function extractGdriveFileId(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^[A-Za-z0-9_-]{22,60}$/.test(s)) return s;
  const patterns = [
    /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{20,60})/i,
    /drive\.google\.com\/(?:open|uc|thumbnail)\?[^#\s]*\bid=([A-Za-z0-9_-]{20,60})/i,
    /lh[0-9]\.googleusercontent\.com\/d\/([A-Za-z0-9_-]{20,60})/i,
    /docs\.google\.com\/uc\?[^#\s]*\bid=([A-Za-z0-9_-]{20,60})/i
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m && m[1]) return m[1];
  }
  return "";
}

export function extractGdriveFolderId(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^[A-Za-z0-9_-]{22,60}$/.test(s)) return s;
  const patterns = [
    /drive\.google\.com\/(?:drive\/)?(?:u\/\d+\/)?folders\/([A-Za-z0-9_-]{20,60})/i,
    /drive\.google\.com\/embeddedfolderview\?[^#\s]*\bid=([A-Za-z0-9_-]{20,60})/i
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m && m[1]) return m[1];
  }
  return "";
}

export function toGdriveImgUrls(raw, width = 900) {
  const id = extractGdriveFileId(raw);
  if (id) {
    const w = Math.max(300, Math.min(2000, Number(width) || 900));
    return {
      id,
      thumb: `https://lh3.googleusercontent.com/d/${id}=w${w}`,
      fallback: `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`,
      full: `https://lh3.googleusercontent.com/d/${id}=w1600`,
      fullFallback: `https://drive.google.com/thumbnail?id=${id}&sz=w1600`
    };
  }
  const s = String(raw || "").trim();
  if (/^https?:\/\/[^\s"'<>]+$/i.test(s)) {
    return { id: "", thumb: s, fallback: s, full: s, fullFallback: s };
  }
  return null;
}

export function toVideoEmbed(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;
  const gId = extractGdriveFileId(s);
  if (gId) {
    return { kind: "gdrive", id: gId, embedUrl: `https://drive.google.com/file/d/${gId}/preview`, src: "" };
  }
  const ytMatch = s.match(/(?:youtube\.com\/(?:watch\?[^#\s]*v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{8,20})/i);
  if (ytMatch && ytMatch[1]) {
    return { kind: "youtube", id: ytMatch[1], embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`, src: "" };
  }
  const vmMatch = s.match(/vimeo\.com\/(?:video\/)?(\d{6,14})/i);
  if (vmMatch && vmMatch[1]) {
    return { kind: "vimeo", id: vmMatch[1], embedUrl: `https://player.vimeo.com/video/${vmMatch[1]}`, src: "" };
  }
  if (/^https?:\/\/[^\s"'<>]+\.(?:mp4|webm|mov|m4v)(?:[?#].*)?$/i.test(s)) {
    return { kind: "mp4", id: "", embedUrl: "", src: s };
  }
  return null;
}

export function resolveTenantIndustry(tenant) {
  const direct = String((tenant && tenant.industry) || "").trim().toLowerCase();
  if (direct && INDUSTRY_SITE_PRESETS[direct]) return direct;
  try {
    const arr = JSON.parse((tenant && tenant.allowed_packs) || "[]");
    if (Array.isArray(arr) && arr.length) {
      const p = String(arr[0] || "").trim().toLowerCase();
      if (INDUSTRY_SITE_PRESETS[p]) return p;
    }
  } catch (e) {}
  return "ecommerce";
}

export function resolveTenantSite(tenant) {
  const ind = resolveTenantIndustry(tenant);
  const preset = INDUSTRY_SITE_PRESETS[ind] || INDUSTRY_SITE_PRESETS.ecommerce;
  let custom = {};
  try { custom = JSON.parse((tenant && tenant.website_json) || "{}"); } catch (e) { custom = {}; }
  const pkgs = Array.isArray(custom.packages) ? custom.packages.slice(0, 50) : preset.packages;
  const themeId = String(custom.theme_id || (ind === "wedding" ? "royal_obsidian" : "maharani_ivory")).trim();
  const baseTheme = WEBSITE_THEMES[themeId] || COMMUNITY_FREE_THEMES[themeId] || WEBSITE_THEMES.royal_obsidian;
  const ct = (custom.custom_theme && typeof custom.custom_theme === "object") ? custom.custom_theme : {};
  const accent = safeColor(custom.accent || ct.accent, baseTheme.accent);
  const heroMedia = toGdriveImgUrls(custom.hero_image || "", 1400);
  const rawGallery = Array.isArray(custom.gallery) ? custom.gallery : [];
  const gallery = rawGallery.slice(0, 600).map((g, i) => {
    const src = (g && (g.id || g.url || g.thumb)) || "";
    const imgs = toGdriveImgUrls(src, 900);
    if (!imgs) return null;
    return {
      id: imgs.id || ("img_" + i),
      thumb: imgs.thumb,
      fallback: imgs.fallback,
      full: imgs.full,
      fullFallback: imgs.fullFallback,
      album: String((g && g.album) || "Portfolio").trim().slice(0, 60) || "Portfolio",
      caption: String((g && g.caption) || "").trim().slice(0, 140)
    };
  }).filter(Boolean);

  const rawClients = Array.isArray(custom.clients) ? custom.clients : [];
  const clientMap = new Map();
  for (const c of rawClients.slice(0, 60)) {
    const nm = String((c && c.name) || "").trim().slice(0, 60);
    if (!nm) continue;
    const cov = toGdriveImgUrls((c && c.cover) || "", 900);
    clientMap.set(nm.toLowerCase(), {
      name: nm,
      tag: String((c && c.tag) || "Wedding").trim().slice(0, 40) || "Wedding",
      folder_url: String((c && c.folder_url) || "").trim().slice(0, 320),
      count: 0,
      cover_thumb: cov ? cov.thumb : "",
      cover_fallback: cov ? cov.fallback : ""
    });
  }
  for (const g of gallery) {
    const key = g.album.toLowerCase();
    let entry = clientMap.get(key);
    if (!entry) {
      entry = { name: g.album, tag: "Showcase", folder_url: "", count: 0, cover_thumb: g.thumb, cover_fallback: g.fallback };
      clientMap.set(key, entry);
    }
    entry.count++;
    if (!entry.cover_thumb) {
      entry.cover_thumb = g.thumb;
      entry.cover_fallback = g.fallback;
    }
  }
  const client_albums = [...clientMap.values()].slice(0, 60);

  const rawVideos = Array.isArray(custom.videos) ? custom.videos : [];
  const videos = rawVideos.slice(0, 60).map((v, i) => {
    const emb = toVideoEmbed((v && (v.url || v.id)) || "");
    if (!emb) return null;
    return {
      id: emb.id || ("vid_" + i),
      kind: emb.kind,
      url: String((v && v.url) || emb.embedUrl || emb.src || "").slice(0, 320),
      embedUrl: emb.embedUrl,
      src: emb.src,
      title: String((v && v.title) || "Showcase Video").trim().slice(0, 120) || "Showcase Video",
      category: String((v && v.category) || "Highlights").trim().slice(0, 50) || "Highlights"
    };
  }).filter(Boolean);

  return {
    industry: ind,
    theme_id: (WEBSITE_THEMES[themeId] || COMMUNITY_FREE_THEMES[themeId]) ? themeId : (themeId === "custom" ? "custom" : "royal_obsidian"),
    theme_name: String(ct.name || baseTheme.name || "Custom Royal").slice(0, 60),
    icon: preset.icon,
    badge: String(custom.badge || preset.badge),
    business_name: String((tenant && tenant.business_name) || "Our Business"),
    headline: String(custom.headline || preset.headline),
    tagline: String(custom.tagline || preset.tagline),
    about: String(custom.about || preset.about),
    cta_label: String(custom.cta_label || preset.ctaLabel),
    phone: String(custom.phone || (tenant && tenant.phone) || "").replace(/\D+/g, ""),
    hero_image: heroMedia ? heroMedia.thumb : "",
    hero_fallback: heroMedia ? heroMedia.fallback : "",
    custom_theme_json: custom.custom_theme && typeof custom.custom_theme === "object" ? JSON.stringify(custom.custom_theme, null, 2) : "",
    packages_tab_label: String(custom.packages_tab_label || "Packages & Pricing").trim().slice(0, 40) || "Packages & Pricing",
    gallery_tab_label: String(custom.gallery_tab_label || "Gallery").trim().slice(0, 40) || "Gallery",
    videos_tab_label: String(custom.videos_tab_label || "Videos").trim().slice(0, 40) || "Videos",
    gallery_title: String(custom.gallery_title || (ind === "wedding" || ind === "frames" ? "Client Stories & Signature Portfolio" : "Our Showcase & Gallery")).slice(0, 90),
    gallery_subtitle: String(custom.gallery_subtitle || "Select a client story or tap any photograph to view full screen & enquire on WhatsApp.").slice(0, 180),
    videos_title: String(custom.videos_title || "Featured Films & Work Videos").slice(0, 90),
    videos_subtitle: String(custom.videos_subtitle || "Watch our work directly here and tap Enquire on any film to check availability.").slice(0, 180),
    gdrive_folder_url: String(custom.gdrive_folder_url || "").slice(0, 300),
    clients: rawClients.slice(0, 60).map(c => ({
      name: String((c && c.name) || "").trim().slice(0, 60),
      tag: String((c && c.tag) || "Wedding").trim().slice(0, 40),
      folder_url: String((c && c.folder_url) || "").trim().slice(0, 320)
    })).filter(c => c.name),
    client_albums,
    gallery,
    videos,
    custom_buttons: (Array.isArray(custom.custom_buttons) ? custom.custom_buttons : []).slice(0, 5).map(b => {
      const act = ["tab_packages", "tab_gallery", "tab_videos", "book", "popup", "url"].includes(String((b && b.action) || "")) ? String(b.action) : "tab_packages";
      return {
        label: String((b && b.label) || "").trim().slice(0, 40),
        style: String((b && b.style) || "outline") === "primary" ? "primary" : "outline",
        action: act,
        target: String((b && b.target) || "").trim().slice(0, 320),
        detail: String((b && b.detail) || "").trim().slice(0, 2000)
      };
    }).filter(b => b.label),
    custom_html: String(custom.custom_html || "").slice(0, 200000),
    has_custom_html: Boolean(String(custom.custom_html || "").trim()),
    accent,
    accentText: safeColor(ct.accentText, baseTheme.accentText),
    accentSoft: safeColor(ct.accentSoft, baseTheme.accentSoft),
    heroBg: safeColor(ct.heroBg, baseTheme.heroBg),
    bg: safeColor(ct.heroBg, baseTheme.heroBg),
    pageBg: safeColor(ct.pageBg, baseTheme.pageBg),
    surface: safeColor(ct.surface, baseTheme.surface),
    cardBg: safeColor(ct.cardBg, baseTheme.cardBg),
    border: safeColor(ct.border, baseTheme.border),
    ink: safeColor(ct.ink, baseTheme.ink),
    muted: safeColor(ct.muted, baseTheme.muted),
    tagBg: safeColor(ct.tagBg, baseTheme.tagBg),
    tagInk: safeColor(ct.tagInk, baseTheme.tagInk),
    inputBg: safeColor(ct.inputBg, baseTheme.inputBg),
    dark: ct.dark !== undefined ? Boolean(ct.dark) : Boolean(baseTheme.dark),
    heroLight: ct.heroLight !== undefined ? Boolean(ct.heroLight) : Boolean(baseTheme.heroLight),
    fontHead: String(ct.fontHead || baseTheme.fontHead).replace(/[<>]/g, "").slice(0, 80),
    fontBody: String(ct.fontBody || baseTheme.fontBody).replace(/[<>]/g, "").slice(0, 80),
    custom_css: sanitizeCustomCss(custom.custom_css || ct.customCss || ""),
    dateLabel: preset.dateLabel,
    detailLabel: preset.detailLabel,
    detailPlaceholder: preset.detailPlaceholder,
    packages: pkgs.map(x => {
      const rawF = Array.isArray(x && x.features) ? x.features : String((x && x.features) || "").split(/\r?\n/);
      return {
        name: String((x && x.name) || "Package").slice(0, 90),
        price: String((x && x.price) || "").slice(0, 40),
        tag: String((x && x.tag) || "").slice(0, 40),
        desc: String((x && x.desc) || "").slice(0, 260),
        features: rawF.map(f => String(f || "").trim().slice(0, 140)).filter(Boolean).slice(0, 20)
      };
    })
  };
}

export function renderClientSiteHtml(base, tenant, postOverride = "") {
  const s = resolveTenantSite(tenant);
  const slug = esc((tenant && tenant.slug) || "");
  const postUrl = esc(postOverride || ((base || "") + "/s/" + ((tenant && tenant.slug) || "") + "/lead"));
  const pkgsJson = JSON.stringify(s.packages).replace(/</g, "\\u003c");
  const galJson = JSON.stringify(s.gallery).replace(/</g, "\\u003c");
  const vidJson = JSON.stringify(s.videos || []).replace(/</g, "\\u003c");
  const btnsJson = JSON.stringify(s.custom_buttons || []).replace(/</g, "\\u003c");
  const clientsJson = JSON.stringify(s.client_albums || []).replace(/</g, "\\u003c");
  const waClean = s.phone ? (s.phone.length === 10 && /^[6-9]/.test(s.phone) ? "91" + s.phone : s.phone) : "";
  const hasGallery = true;
  const hasVideos = (s.videos || []).length > 0;

  if (s.custom_html) {
    const waHref = waClean ? ("https://wa.me/" + waClean) : "#book";
    const dock = `<div id="dfDock" style="position:fixed;bottom:14px;right:14px;z-index:9999;display:flex;gap:8px;flex-wrap:wrap;background:rgba(15,23,42,.92);padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.22);box-shadow:0 14px 36px rgba(0,0,0,.35)">
      <a href="${esc(waHref)}" target="_blank" style="background:${s.accent};color:${s.accentText};text-decoration:none;padding:7px 14px;border-radius:999px;font:700 13px/1.2 sans-serif">${esc(s.cta_label)}</a>
    </div>`;
    let outHtml = s.custom_html
      .replace(/\{\{\s*business_name\s*\}\}/gi, esc(s.business_name))
      .replace(/\{\{\s*headline\s*\}\}/gi, esc(s.headline))
      .replace(/\{\{\s*tagline\s*\}\}/gi, esc(s.tagline))
      .replace(/\{\{\s*about\s*\}\}/gi, esc(s.about))
      .replace(/\{\{\s*phone\s*\}\}/gi, esc(waClean || s.phone))
      .replace(/\{\{\s*whatsapp_url\s*\}\}/gi, esc(waHref));
    if (s.custom_css) {
      outHtml = outHtml.includes("</head>")
        ? outHtml.replace("</head>", `<style>${s.custom_css}</style></head>`)
        : (`<style>${s.custom_css}</style>` + outHtml);
    }
    if (!outHtml.includes("dfDock") && !outHtml.includes(postUrl)) {
      outHtml = outHtml.includes("</body>") ? outHtml.replace("</body>", dock + "</body>") : (outHtml + dock);
    }
    return outHtml;
  }

  const heroOverlay = s.hero_image
    ? `background-image:linear-gradient(135deg,rgba(10,8,6,.82),rgba(10,8,6,.56)),url('${esc(s.hero_image)}');background-size:cover;background-position:center;`
    : "";
  const lightHero = Boolean(s.heroLight && !s.hero_image);
  const hBgCss = lightHero
    ? `radial-gradient(circle at 82% 18%,${s.accentSoft},transparent 48%),linear-gradient(160deg,${s.heroBg} 0%,${s.pageBg} 100%)`
    : `radial-gradient(circle at 82% 18%,${s.accentSoft},transparent 44%),linear-gradient(160deg,${s.heroBg} 0%,#14110F 100%)`;
  const hInk = lightHero ? s.ink : "#FFFDF8";
  const hSub = lightHero ? s.muted : "rgba(248,250,252,.84)";
  const hNav = lightHero ? s.ink : "rgba(255,255,255,.88)";
  const hNavHover = lightHero ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.1)";
  const hLine = lightHero ? s.border : "rgba(255,255,255,0.12)";
  const hFrame = lightHero ? s.border : "rgba(255,255,255,0.08)";
  const hPillBg = lightHero ? s.tagBg : s.accentSoft;
  const hPillInk = lightHero ? s.tagInk : "#FDE68A";
  const hGhost = lightHero ? `background:rgba(255,255,255,.82);color:${s.ink};border:1px solid ${s.border}` : "background:rgba(255,255,255,.10);color:#FFF;border:1px solid rgba(255,255,255,.26)";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.business_name)} — ${esc(s.badge)}</title>
<meta name="description" content="${esc(s.tagline)}">
<meta property="og:title" content="${esc(s.business_name)} — ${esc(s.headline)}">
<meta property="og:description" content="${esc(s.tagline)}">
${s.hero_image ? `<meta property="og:image" content="${esc(s.hero_image)}">` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:${s.fontBody};background:${s.pageBg};color:${s.ink};line-height:1.55}
.hero{position:relative;overflow:hidden;background:${hBgCss};${heroOverlay}color:${hInk};padding:22px 18px 54px;border-bottom:2px solid ${s.accent}}
.hero::after{content:"";position:absolute;inset:12px;border:1px solid ${hFrame};border-radius:18px;pointer-events:none}
.wrap{max-width:1100px;margin:0 auto;position:relative;z-index:1}
.nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:32px;padding-bottom:14px;border-bottom:1px solid ${hLine}}
.brand{display:flex;align-items:center;gap:11px;font-family:${s.fontHead};font-weight:700;font-size:24px;letter-spacing:.3px;color:${hInk};cursor:pointer}
.logo{width:42px;height:42px;border-radius:12px;background:${s.accent};color:${s.accentText};display:grid;place-items:center;font-size:20px;box-shadow:0 8px 20px rgba(0,0,0,.22)}
.navLinks{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.navTab{border:1px solid transparent;background:transparent;color:${hNav};font-family:inherit;font-size:13.5px;font-weight:700;padding:8px 14px;border-radius:999px;cursor:pointer;transition:.15s}
.navTab:hover{background:${hNavHover}}
.navTab.on{background:${s.accent};color:${s.accentText};border-color:${s.accent};box-shadow:0 6px 16px rgba(0,0,0,.16)}
.pill{display:inline-flex;align-items:center;gap:7px;padding:6px 15px;border-radius:999px;background:${hPillBg};color:${hPillInk};border:1px solid ${s.accent};font-size:12px;font-weight:700;letter-spacing:.6px;text-transform:uppercase}
.ornament{display:flex;align-items:center;gap:10px;margin:14px 0 8px;color:${s.accent};font-size:13px;letter-spacing:3px}
.ornament span{height:1px;width:48px;background:linear-gradient(90deg,${s.accent},transparent)}
h1{font-family:${s.fontHead};font-size:clamp(32px,5vw,54px);line-height:1.08;margin:10px 0 12px;font-weight:700;max-width:780px;letter-spacing:-.2px;color:${hInk}}
.sub{color:${hSub};font-size:16.5px;max-width:650px;margin:0 0 24px}
.ctaRow{display:flex;gap:12px;flex-wrap:wrap}
.btn{border:0;border-radius:12px;padding:12px 22px;font-size:14.5px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:8px;transition:transform .15s,box-shadow .15s,opacity .15s}
.btn:hover{transform:translateY(-1px)}
.btnPrimary{background:${s.accent};color:${s.accentText};box-shadow:0 10px 24px rgba(0,0,0,.18)}
.btnGhost{${hGhost};backdrop-filter:blur(6px)}
.tabPane{display:none}
.tabPane.on{display:block;animation:fadeTab .2s ease}
@keyframes fadeTab{from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:none}}
.section{padding:46px 18px}
.secHead{text-align:center;max-width:680px;margin:0 auto 28px}
.secEyebrow{font-size:11px;font-weight:800;letter-spacing:2.2px;text-transform:uppercase;color:${s.accent};margin-bottom:6px}
.secHead h2{font-family:${s.fontHead};margin:0 0 8px;font-size:clamp(28px,3.6vw,38px);font-weight:700;color:${s.ink};line-height:1.15}
.secHead p{color:${s.muted};margin:0;font-size:15px}
.quickGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-bottom:38px}
.quickTile{background:${s.cardBg};border:1px solid ${s.border};border-radius:18px;padding:20px;text-align:left;cursor:pointer;transition:.18s;box-shadow:0 10px 26px rgba(0,0,0,.07)}
.quickTile:hover{transform:translateY(-3px);border-color:${s.accent}}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.card{background:${s.cardBg};border:1px solid ${s.border};border-radius:20px;padding:24px;box-shadow:0 14px 32px rgba(0,0,0,.09);display:flex;flex-direction:column;justify-content:space-between;transition:transform .18s,border-color .18s;position:relative;overflow:hidden}
.card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,${s.accent},transparent);opacity:.8}
.card:hover{transform:translateY(-3px);border-color:${s.accent}}
.tag{display:inline-block;padding:4px 11px;border-radius:999px;font-size:11px;font-weight:800;background:${s.tagBg};color:${s.tagInk};margin-bottom:10px;letter-spacing:.3px}
.cardTitle{font-family:${s.fontHead};margin:0 0 4px;font-size:24px;font-weight:700;color:${s.ink}}
.price{font-size:26px;font-weight:800;color:${s.accent};margin:8px 0}
.incList{list-style:none;margin:10px 0 18px;padding:12px 0 0;border-top:1px dashed ${s.border};display:grid;gap:7px}
.incList li{font-size:13.5px;color:${s.ink};display:flex;align-items:flex-start;gap:8px;line-height:1.4}
.incChk{color:${s.accent};font-weight:900;flex-shrink:0}
.galTabs{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:22px}
.galTab{padding:7px 15px;border-radius:999px;border:1px solid ${s.border};background:${s.surface};color:${s.muted};font-size:12.5px;font-weight:700;cursor:pointer;transition:.15s}
.galTab.on,.galTab:hover{background:${s.accent};color:${s.accentText};border-color:${s.accent}}
.clientGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin-bottom:28px}
.clientCard{position:relative;border-radius:18px;overflow:hidden;border:1px solid ${s.border};background:${s.cardBg};cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.12);transition:transform .2s,border-color .2s;text-align:left;padding:0}
.clientCard:hover,.clientCard.on{transform:translateY(-3px);border-color:${s.accent};box-shadow:0 0 0 2px ${s.accent}}
.clientCardCover{width:100%;aspect-ratio:4/3;background:${s.heroBg};overflow:hidden;position:relative}
.clientCardCover img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}
.clientCard:hover .clientCardCover img{transform:scale(1.06)}
.clientCardBody{padding:13px 15px}
.clientTag{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:.4px;padding:2px 8px;border-radius:999px;background:${s.tagBg};color:${s.tagInk};margin-bottom:5px}
.clientName{font-family:${s.fontHead};font-size:21px;font-weight:700;color:${s.ink};margin:0;line-height:1.2}
.clientMeta{font-size:12px;color:${s.muted};margin-top:4px;display:flex;justify-content:space-between;align-items:center}
.galGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.galItem{position:relative;border-radius:16px;overflow:hidden;border:1px solid ${s.border};background:${s.cardBg};aspect-ratio:4/5;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.12)}
.galItem img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}
.galItem:hover img{transform:scale(1.05)}
.galCap{position:absolute;inset:auto 0 0 0;padding:28px 12px 10px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.78));color:#fff;font-size:12px;font-weight:600;display:flex;justify-content:space-between;align-items:flex-end;gap:6px}
.galAlb{font-size:10px;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,.18);backdrop-filter:blur(4px);white-space:nowrap}
.vidGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}
.vidCard{background:${s.cardBg};border:1px solid ${s.border};border-radius:20px;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,.11);display:flex;flex-direction:column}
.vidFrameWrap{position:relative;width:100%;aspect-ratio:16/9;background:#09090B}
.vidFrameWrap iframe,.vidFrameWrap video{position:absolute;inset:0;width:100%;height:100%;border:0}
.vidBody{padding:15px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.lb{position:fixed;inset:0;background:rgba(5,4,3,.94);z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;padding:18px}
.lb.open{display:flex}
.lbTop{position:absolute;top:14px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:center;color:#F8FAFC}
.lbBtn{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:999px;padding:8px 14px;cursor:pointer;font-weight:700;font-size:13px}
.lbImg{max-width:92vw;max-height:74vh;border-radius:14px;border:1px solid rgba(212,175,55,.4);box-shadow:0 24px 60px rgba(0,0,0,.7);object-fit:contain}
.lbFoot{margin-top:14px;text-align:center;color:#E2E8F0;font-size:14px;display:flex;flex-direction:column;align-items:center;gap:10px}
.bookWrap{background:${s.surface};border:1px solid ${s.border};border-radius:24px;padding:30px;max-width:720px;margin:0 auto;box-shadow:0 22px 46px rgba(0,0,0,.12);position:relative}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
label{display:block;font-size:12px;font-weight:700;color:${s.ink};margin:8px 0 4px}
input,select,textarea{width:100%;padding:11px 13px;border:1px solid ${s.border};border-radius:11px;font-size:14px;background:${s.inputBg};color:${s.ink};font-family:inherit}
input:focus,select:focus,textarea:focus{outline:none;border-color:${s.accent}}
footer{text-align:center;padding:30px 18px;font-size:12.5px;color:${s.muted};border-top:1px solid ${s.border};background:${s.surface}}
@media(max-width:640px){.fgrid{grid-template-columns:1fr}.galGrid{grid-template-columns:repeat(2,1fr);gap:10px}.vidGrid{grid-template-columns:1fr}}
${s.custom_css ? s.custom_css : ""}
</style>
</head>
<body>
<section class="hero">
  <div class="wrap">
    <div class="nav">
      <div class="brand" onclick="switchSiteTab('home')"><div class="logo" style="font-size:15px;font-weight:800;letter-spacing:.5px">${esc((s.business_name.trim().split(/\s+/).map(w => w[0] || "").join("").slice(0, 2) || "DF").toUpperCase())}</div><span>${esc(s.business_name)}</span></div>
      <div class="navLinks" id="siteNavTabs">
        <button type="button" class="navTab on" data-st="home" onclick="switchSiteTab('home')">Home</button>
        <button type="button" class="navTab" data-st="packages" onclick="switchSiteTab('packages')">${esc(s.packages_tab_label)}</button>
        ${hasGallery ? `<button type="button" class="navTab" data-st="gallery" onclick="switchSiteTab('gallery')">${esc(s.gallery_tab_label)}</button>` : ""}
        ${hasVideos ? `<button type="button" class="navTab" data-st="videos" onclick="switchSiteTab('videos')">${esc(s.videos_tab_label)}</button>` : ""}
        <button type="button" class="navTab" data-st="book" onclick="switchSiteTab('home',true)">Enquire</button>
        ${waClean ? `<a class="btn btnGhost" style="padding:7px 13px;font-size:12.5px;border-radius:999px" href="https://wa.me/${waClean}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      </div>
    </div>
    <span class="pill">${esc(s.badge)}</span>
    <div class="ornament"><span></span></div>
    <h1>${esc(s.headline)}</h1>
    <p class="sub">${esc(s.tagline)}</p>
    <div class="ctaRow">
      ${(s.custom_buttons && s.custom_buttons.length)
        ? s.custom_buttons.map((b, i) => `<button type="button" class="btn ${b.style === "primary" ? "btnPrimary" : "btnGhost"}" onclick="runCustomBtn(${i})">${esc(b.label)}${b.style === "primary" ? " &rarr;" : ""}</button>`).join("")
        : `<button type="button" class="btn btnPrimary" onclick="switchSiteTab('packages')">${esc(s.packages_tab_label)} &rarr;</button>
           <button type="button" class="btn btnGhost" onclick="switchSiteTab('gallery')">${esc(s.gallery_tab_label)}</button>
           ${hasVideos ? `<button type="button" class="btn btnGhost" onclick="switchSiteTab('videos')">${esc(s.videos_tab_label)}</button>` : ""}`
      }
    </div>
  </div>
</section>

<div id="viewHome" class="tabPane on">
  <section class="section" style="padding-bottom:16px">
    <div class="wrap">
      <div class="secHead" style="margin-bottom:24px">
        <div class="secEyebrow">Welcome to ${esc(s.business_name)}</div>
        <h2>Explore Our Work &amp; Offerings</h2>
        <p>${esc(s.about)}</p>
      </div>
      <div class="quickGrid">
        <button type="button" class="quickTile" onclick="switchSiteTab('packages')">
          <span class="tag">${s.packages.length} Options Ready</span>
          <h3 class="cardTitle" style="font-size:21px">${esc(s.packages_tab_label)}</h3>
          <p style="margin:6px 0 0;font-size:13.5px;color:${s.muted}">View complete package details, inclusions checklist &amp; pricing.</p>
        </button>
        <button type="button" class="quickTile" onclick="switchSiteTab('gallery')">
          <span class="tag">${s.gallery.length ? (s.gallery.length + " Photos" + (s.client_albums.length > 1 ? (" • " + s.client_albums.length + " Clients") : "")) : "Showcase"}</span>
          <h3 class="cardTitle" style="font-size:21px">${esc(s.gallery_tab_label)}</h3>
          <p style="margin:6px 0 0;font-size:13.5px;color:${s.muted}">Browse our curated client albums &amp; showcase photography.</p>
        </button>
        ${hasVideos ? `<button type="button" class="quickTile" onclick="switchSiteTab('videos')">
          <span class="tag">${s.videos.length} Videos</span>
          <h3 class="cardTitle" style="font-size:21px">${esc(s.videos_tab_label)}</h3>
          <p style="margin:6px 0 0;font-size:13.5px;color:${s.muted}">Watch reels, highlight films &amp; work walkthroughs directly here.</p>
        </button>` : ""}
      </div>
    </div>
  </section>

  <section class="section" id="book" style="padding-top:10px">
    <div class="wrap">
      <div class="bookWrap">
        <div class="secEyebrow" style="text-align:center">Instant WhatsApp Concierge</div>
        <h2 style="font-family:${s.fontHead};font-size:32px;margin:0 0 6px;text-align:center;color:${s.ink}">${esc(s.cta_label)}</h2>
        <p style="margin:0 0 18px;text-align:center;color:${s.muted};font-size:14px">Submit your details below — our team will reply straight on your WhatsApp!</p>
        <div class="fgrid">
          <div><label>Your Name *</label><input id="cName" placeholder="Eg: Karthik"></div>
          <div><label>WhatsApp Number *</label><input id="cPhone" type="tel" placeholder="9876543210"></div>
          <div><label>Selected Package / Service</label><select id="cPkg"></select></div>
          <div><label>${esc(s.dateLabel)}</label><input id="cDate" type="date"></div>
        </div>
        <label>${esc(s.detailLabel)}</label>
        <textarea id="cNotes" rows="3" placeholder="${esc(s.detailPlaceholder)}"></textarea>
        <button type="button" id="cBtn" class="btn btnPrimary" style="width:100%;justify-content:center;margin-top:14px" onclick="sendLead()">${esc(s.cta_label)} &rarr;</button>
        <div id="cMsg" style="margin-top:12px;text-align:center;font-size:14px;font-weight:700"></div>
      </div>
    </div>
  </section>
</div>

<div id="viewPackages" class="tabPane">
  <section class="section" id="packages">
    <div class="wrap">
      <div class="secHead">
        <div class="secEyebrow">Complete Details &amp; Inclusions</div>
        <h2>${esc(s.packages_tab_label)}</h2>
        <p>${esc(s.about)}</p>
      </div>
      <div class="grid" id="pkgGrid"></div>
    </div>
  </section>
</div>

${hasGallery ? `
<div id="viewGallery" class="tabPane">
  <section class="section" id="portfolio">
    <div class="wrap">
      <div class="secHead">
        <div class="secEyebrow">${esc(s.gallery_tab_label)} Showcase</div>
        <h2>${esc(s.gallery_title)}</h2>
        <p>${esc(s.gallery_subtitle)}</p>
      </div>
      <div id="clientCardsGrid" class="clientGrid" style="display:none"></div>
      <div class="galTabs" id="galTabs"></div>
      <div id="galActiveHead" style="display:none;text-align:center;margin-bottom:14px;font-size:14px;color:${s.muted}"></div>
      <div id="galGrid" class="galGrid"></div>
      ${!s.gallery.length ? `<div style="text-align:center;padding:34px 18px;border:1px dashed ${s.border};border-radius:16px;color:${s.muted};font-size:14px">Gallery showcase is being curated — check back soon or click Enquire to request sample work on WhatsApp.</div>` : ""}
    </div>
  </section>
</div>` : ""}

<div class="lb" id="customInfoModal" onclick="if(event.target===this)this.classList.remove('open')">
  <div style="background:${s.surface};color:${s.ink};border:1px solid ${s.border};border-radius:20px;padding:24px;max-width:540px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.45)">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
      <h3 id="ciTitle" style="font-family:${s.fontHead};font-size:26px;margin:0"></h3>
      <button type="button" class="lbBtn" style="color:${s.ink};border-color:${s.border};background:transparent" onclick="document.getElementById('customInfoModal').classList.remove('open')">Close</button>
    </div>
    <div id="ciBody" style="font-size:14.5px;line-height:1.6;white-space:pre-wrap;color:${s.muted};margin-bottom:16px"></div>
    <button type="button" class="btn btnPrimary" style="width:100%;justify-content:center" onclick="document.getElementById('customInfoModal').classList.remove('open');switchSiteTab('home',true)">${esc(s.cta_label)} &rarr;</button>
  </div>
</div>

${hasVideos ? `
<div id="viewVideos" class="tabPane">
  <section class="section" id="videos">
    <div class="wrap">
      <div class="secHead">
        <div class="secEyebrow">${esc(s.videos_tab_label)} Theater</div>
        <h2>${esc(s.videos_title)}</h2>
        <p>${esc(s.videos_subtitle)}</p>
      </div>
      <div class="galTabs" id="vidTabs"></div>
      <div class="vidGrid" id="vidGrid"></div>
    </div>
  </section>
</div>` : ""}

<div class="lb" id="lbModal" onclick="if(event.target===this)lbClose()">
  <div class="lbTop">
    <div id="lbCount" style="font-size:13px;font-weight:700"></div>
    <div style="display:flex;gap:8px">
      <button type="button" class="lbBtn" onclick="lbNav(-1)">&larr; Prev</button>
      <button type="button" class="lbBtn" onclick="lbNav(1)">Next &rarr;</button>
      <button type="button" class="lbBtn" onclick="lbClose()">Close</button>
    </div>
  </div>
  <img id="lbImg" class="lbImg" referrerpolicy="no-referrer" alt="Gallery photo">
  <div class="lbFoot">
    <div id="lbCap"></div>
    <button type="button" class="btn btnPrimary" style="padding:9px 18px;font-size:13px" onclick="lbEnquire()">Enquire About This Photo</button>
  </div>
</div>

<footer>
  <b>${esc(s.business_name)}</b> &bull; Official Booking &amp; Inquiry Portal (${slug})<br>
  Powered by <b>DhanvaFlow</b> WhatsApp Automation
</footer>

<script>
var PKGS=${pkgsJson};
var GAL=${galJson};
var VIDS=${vidJson};
var BTNS=${btnsJson};
var CLIENTS=${clientsJson};
var POST_URL=${JSON.stringify(postUrl)};
var WA_NUM=${JSON.stringify(waClean)};
var BIZ=${JSON.stringify(s.business_name)};
var MUTED=${JSON.stringify(s.muted)};
var LB_CUR=0,GAL_FLT=GAL,SHOW_LIMIT=36;
function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function imgFallback(el){if(el.dataset.tried)return;el.dataset.tried='1';if(el.dataset.fb)el.src=el.dataset.fb;}
function runCustomBtn(idx){
  var b=BTNS[idx];if(!b)return;
  if(b.action==='tab_packages')switchSiteTab('packages');
  else if(b.action==='tab_gallery')switchSiteTab('gallery');
  else if(b.action==='tab_videos')switchSiteTab('videos');
  else if(b.action==='book')switchSiteTab('home',true);
  else if(b.action==='url'&&b.target&&/^https?:\\/\\//i.test(b.target))window.open(b.target,'_blank','noopener');
  else if(b.action==='popup'){
    document.getElementById('ciTitle').textContent=b.target||b.label;
    document.getElementById('ciBody').textContent=b.detail||'';
    document.getElementById('customInfoModal').classList.add('open');
  }else switchSiteTab('home',true);
}
function switchSiteTab(tab,scrollBook){
  var map={home:'viewHome',packages:'viewPackages',gallery:'viewGallery',videos:'viewVideos'};
  if(!document.getElementById(map[tab]))tab='home';
  Object.keys(map).forEach(function(k){
    var el=document.getElementById(map[k]);
    if(el)el.classList.toggle('on',k===tab);
  });
  document.querySelectorAll('#siteNavTabs .navTab').forEach(function(b){
    b.classList.toggle('on',b.getAttribute('data-st')===tab);
  });
  if(scrollBook){
    var bk=document.getElementById('book');
    if(bk)bk.scrollIntoView({behavior:'smooth'});
  }else if(tab!=='home'){
    var target=document.getElementById(map[tab]);
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
  }
}
function renderClientCards(activeAlbum){
  var cg=document.getElementById('clientCardsGrid');
  if(!cg)return;
  if(!CLIENTS||CLIENTS.length<2){cg.style.display='none';return;}
  cg.style.display='grid';
  cg.innerHTML=CLIENTS.map(function(c){
    var on=(activeAlbum===c.name);
    var cov=c.cover_thumb?'<img src="'+esc(c.cover_thumb)+'" data-fb="'+esc(c.cover_fallback||c.cover_thumb)+'" referrerpolicy="no-referrer" loading="lazy" onerror="imgFallback(this)" alt="'+esc(c.name)+'">':'<div style="width:100%;height:100%;display:grid;place-items:center;font-size:14px;font-weight:700;opacity:.6">Album</div>';
    return '<button type="button" class="clientCard'+(on?' on':'')+'" onclick="pickClientAlbum('+JSON.stringify(c.name)+')">'+
      '<div class="clientCardCover">'+cov+'</div>'+
      '<div class="clientCardBody">'+
        '<span class="clientTag">'+esc(c.tag||'Wedding')+'</span>'+
        '<h3 class="clientName">'+esc(c.name)+'</h3>'+
        '<div class="clientMeta"><span>'+Number(c.count||0)+' Photos</span><span>View Album &rarr;</span></div>'+
      '</div>'+
    '</button>';
  }).join('');
}
function pickClientAlbum(name){
  renderGal(name);
  var el=document.getElementById('galTabs');
  if(el)el.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderGal(album){
  var grid=document.getElementById('galGrid'),tabs=document.getElementById('galTabs'),hd=document.getElementById('galActiveHead');
  renderClientCards(album||'All');
  if(!grid||!GAL.length)return;
  var albums=['All'];
  CLIENTS.forEach(function(c){if(c.name&&albums.indexOf(c.name)<0)albums.push(c.name);});
  GAL.forEach(function(g){var a=g.album||'Portfolio';if(albums.indexOf(a)<0)albums.push(a);});
  if(tabs){
    tabs.innerHTML=albums.length>2?albums.map(function(a){
      return '<button type="button" class="galTab'+((album||'All')===a?' on':'')+'" onclick="renderGal('+JSON.stringify(a)+')">'+esc(a)+'</button>';
    }).join(''):'';
  }
  GAL_FLT=(!album||album==='All')?GAL:GAL.filter(function(g){return (g.album||'Portfolio')===album;});
  if(hd){
    if(album&&album!=='All'){
      hd.style.display='block';
      hd.innerHTML='Showing <b style="color:inherit">'+esc(album)+'</b> ('+GAL_FLT.length+' photos) &bull; <a href="javascript:void(0)" onclick="renderGal(\\'All\\')" style="color:inherit;text-decoration:underline">Show All Clients</a>';
    }else if(GAL_FLT.length>SHOW_LIMIT){
      hd.style.display='block';
      hd.textContent='Showing latest '+SHOW_LIMIT+' of '+GAL_FLT.length+' photos — tap any Client Card above to view their full album.';
    }else{
      hd.style.display='none';
    }
  }
  var vis=(!album||album==='All')?GAL_FLT.slice(0,SHOW_LIMIT):GAL_FLT;
  grid.innerHTML=vis.map(function(g,idx){
    return '<div class="galItem" onclick="lbOpen('+idx+')">'+
      '<img src="'+esc(g.thumb)+'" data-fb="'+esc(g.fallback||g.thumb)+'" referrerpolicy="no-referrer" loading="lazy" onerror="imgFallback(this)" alt="'+esc(g.caption||g.album||'Showcase')+'">'+
      '<div class="galCap"><span>'+esc(g.caption||'')+'</span><span class="galAlb">'+esc(g.album||'Portfolio')+'</span></div>'+
    '</div>';
  }).join('');
}
function renderVids(cat){
  var grid=document.getElementById('vidGrid'),tabs=document.getElementById('vidTabs');
  if(!grid||!VIDS.length)return;
  var cats=['All'];
  VIDS.forEach(function(v){var c=v.category||'Highlights';if(cats.indexOf(c)<0)cats.push(c);});
  if(tabs){
    tabs.innerHTML=cats.length>2?cats.map(function(c){
      return '<button type="button" class="galTab'+((cat||'All')===c?' on':'')+'" onclick="renderVids('+JSON.stringify(c)+')">'+esc(c)+'</button>';
    }).join(''):'';
  }
  var list=(!cat||cat==='All')?VIDS:VIDS.filter(function(v){return (v.category||'Highlights')===cat;});
  grid.innerHTML=list.map(function(v,idx){
    var frame=v.kind==='mp4'
      ?'<video controls playsinline preload="metadata" src="'+esc(v.src)+'"></video>'
      :'<iframe src="'+esc(v.embedUrl)+'" allow="autoplay; fullscreen; encrypted-media" allowfullscreen loading="lazy"></iframe>';
    return '<div class="vidCard">'+
      '<div class="vidFrameWrap">'+frame+'</div>'+
      '<div class="vidBody">'+
        '<div><span class="tag" style="margin-bottom:4px">'+esc(v.category||'Video')+'</span><h3 class="cardTitle" style="font-size:19px">'+esc(v.title||'Showcase Video')+'</h3></div>'+
        '<button type="button" class="btn btnPrimary" style="padding:8px 14px;font-size:12.5px" onclick="vidEnquire('+idx+')">Enquire</button>'+
      '</div>'+
    '</div>';
  }).join('');
}
function vidEnquire(idx){
  var v=VIDS[idx];
  switchSiteTab('home',true);
  var notes=document.getElementById('cNotes');
  if(notes&&v)notes.value='Enquiry about video: '+(v.title||'')+(v.category?(' ('+v.category+')'):'');
}
function lbOpen(idx){
  if(!GAL_FLT.length)return;
  LB_CUR=((idx%GAL_FLT.length)+GAL_FLT.length)%GAL_FLT.length;
  var g=GAL_FLT[LB_CUR],im=document.getElementById('lbImg');
  im.dataset.tried='';
  im.dataset.fb=g.fullFallback||g.fallback||g.thumb;
  im.onerror=function(){imgFallback(im);};
  im.src=g.full||g.thumb;
  document.getElementById('lbCount').textContent=(LB_CUR+1)+' / '+GAL_FLT.length+' • '+(g.album||'Portfolio');
  document.getElementById('lbCap').textContent=g.caption||'';
  document.getElementById('lbModal').classList.add('open');
}
function lbNav(d){lbOpen(LB_CUR+d);}
function lbClose(){document.getElementById('lbModal').classList.remove('open');}
function lbEnquire(){
  var g=GAL_FLT[LB_CUR];
  lbClose();
  switchSiteTab('home',true);
  var notes=document.getElementById('cNotes');
  if(notes&&g){notes.value='Interested in style from '+(g.album||'Portfolio')+(g.caption?(' — '+g.caption):'')+(g.id?(' [Ref: '+g.id.slice(0,12)+']'):'');}
}
document.addEventListener('keydown',function(e){
  var lb=document.getElementById('lbModal');
  if(!lb||!lb.classList.contains('open'))return;
  if(e.key==='Escape')lbClose();
  else if(e.key==='ArrowLeft')lbNav(-1);
  else if(e.key==='ArrowRight')lbNav(1);
});
(function init(){
  var grid=document.getElementById('pkgGrid'),sel=document.getElementById('cPkg');
  if(grid){
    grid.innerHTML=PKGS.map(function(p,i){
      var inc=(p.features&&p.features.length)?('<ul class="incList">'+p.features.map(function(f){return '<li><span class="incChk">&#10003;</span><span>'+esc(f)+'</span></li>'}).join('')+'</ul>'):'';
      return '<div class="card"><div>'+
        (p.tag?'<span class="tag">'+esc(p.tag)+'</span>':'')+
        '<h3 class="cardTitle">'+esc(p.name)+'</h3>'+
        (p.price?'<div class="price">'+esc(p.price)+'</div>':'')+
        (p.desc?('<p style="color:'+esc(MUTED)+';font-size:14px;margin:8px 0 12px">'+esc(p.desc)+'</p>'):'')+
        inc+
      '</div><button type="button" class="btn btnPrimary" style="width:100%;justify-content:center" onclick="pickPkg('+i+')">Select &amp; Book Package &rarr;</button></div>';
    }).join('');
  }
  if(sel){
    sel.innerHTML=PKGS.map(function(p){return '<option value="'+esc(p.name)+'">'+esc(p.name)+(p.price?' ('+esc(p.price)+')':'')+'</option>'}).join('')+'<option value="Custom Requirement">Custom Requirement</option>';
  }
  renderGal('All');
  renderVids('All');
  var h=String(location.hash||'').toLowerCase();
  if(h==='#packages')switchSiteTab('packages');
  else if(h==='#gallery'||h==='#portfolio')switchSiteTab('gallery');
  else if(h==='#videos')switchSiteTab('videos');
  else if(h==='#book')switchSiteTab('home',true);
})();
function pickPkg(idx){
  var sel=document.getElementById('cPkg');
  if(sel&&PKGS[idx])sel.value=PKGS[idx].name;
  switchSiteTab('home',true);
}
async function sendLead(){
  var name=document.getElementById('cName').value.trim();
  var phone=document.getElementById('cPhone').value.trim();
  var pkg=document.getElementById('cPkg').value;
  var dt=document.getElementById('cDate').value;
  var notes=document.getElementById('cNotes').value.trim();
  var msg=document.getElementById('cMsg'),btn=document.getElementById('cBtn');
  if(!name||phone.replace(/\\D+/g,'').length<10){
    msg.style.color='#B91C1C';
    msg.textContent='Please enter your Name and a valid 10-digit WhatsApp number.';
    return;
  }
  btn.disabled=true;msg.style.color=MUTED;msg.textContent='Sending your inquiry...';
  try{
    var r=await fetch(POST_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:name,phone:phone,package_name:pkg,event_date:dt,notes:notes})});
    var d=await r.json().catch(function(){return {}});
    if(!r.ok)throw new Error(d.error||'Failed to submit inquiry');
    msg.style.color='#059669';
    msg.innerHTML='Inquiry received by '+esc(BIZ)+'! '+(d.wa_url?('<a href="'+esc(d.wa_url)+'" target="_blank" style="color:#059669;text-decoration:underline">Tap here to open WhatsApp chat now &rarr;</a>'):'We will message you on WhatsApp shortly.');
    document.getElementById('cNotes').value='';
  }catch(e){
    msg.style.color='#B91C1C';
    msg.textContent=e.message||'Could not send inquiry. Please try again.';
  }
  btn.disabled=false;
}
</script>
</body>
</html>`;
}
