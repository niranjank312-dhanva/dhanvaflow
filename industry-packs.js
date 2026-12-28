function buildLinearFlow({ id, name, icon, category, tagline, trigger, advantages, recommended_plan, recommended_fee, steps }) {
  const nodes = [];
  const connections = [];
  const tKey = "n_trig_" + id;
  nodes.push({
    node_key: tKey,
    type: "trigger",
    title: "Trigger",
    config: trigger,
    x: 340,
    y: 40
  });
  let prevKey = tKey;
  steps.forEach((st, idx) => {
    const k = "n_" + id + "_" + (idx + 1);
    nodes.push({
      node_key: k,
      type: st.type,
      title: st.title,
      config: st.config || {},
      delay_seconds: st.delay_seconds || 0,
      x: 340,
      y: 190 + idx * 170
    });
    if (st.type === "followup_sequence") {
      connections.push({ from_node: prevKey, from_port: "followup", to_node: k });
    } else {
      connections.push({ from_node: prevKey, from_port: st.from_port || "next", to_node: k });
      prevKey = k;
    }
  });
  return {
    id,
    name,
    icon,
    category,
    tagline,
    recommended_plan,
    recommended_fee,
    advantages,
    flow: { name, description: tagline, trigger, nodes, connections }
  };
}

export const INDUSTRY_PACKS = [
  buildLinearFlow({
    id: "wedding",
    icon: "📸",
    name: "Wedding & Event Photography",
    category: "Studios & Photographers",
    tagline: "Auto-reply to wedding & candid shoot inquiries, collect Muhurtham date & venue city, and share packages 24/7.",
    recommended_plan: "Autopilot",
    recommended_fee: 3499,
    advantages: [
      "Showcase Traditional, Candid, Pre-Wedding & Cinematic packages instantly with sample photos/reels",
      "Auto-collect Event Type, Muhurtham Date, Venue City & Couple Name before your team even picks up",
      "Instantly check & log date availability to your Studio Google Sheet + alert Live Inbox",
      "Zero commission or extra WhatsApp markup on your Meta ad leads",
      "Automated follow-up reminder if client has not confirmed their event date"
    ],
    trigger: { type: "keyword", keyword: "wedding, photography, candid, shoot, album, package, rate", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_list",
        title: "Wedding Packages Menu",
        config: {
          body: "Vanakkam! 🙏 Thank you for contacting us for your special day 📸\nPlease choose the shoot/package you are looking for:",
          button_text: "View Packages",
          rows: [
            { title: "Candid + Traditional", description: "Full wedding coverage + cinematic reel" },
            { title: "Budget Wedding Pack", description: "Traditional photo + HD video + album" },
            { title: "Pre-Wedding / Outdoor", description: "Couple outdoor shoot + edits" },
            { title: "Baby / Engagement", description: "Birthday, baby shower or engagement" }
          ]
        }
      },
      { type: "ask_question", title: "Ask Event Date", config: { body: "Awesome choice! ✨ What is your Event / Muhurtham Date? (Eg: 18-02-2027)", var_name: "event_date" } },
      { type: "ask_question", title: "Ask City & Venue", config: { body: "Which City / Mandapam is the event at?", var_name: "city" } },
      { type: "ask_question", title: "Ask Client Name", config: { body: "May I know your good Name please? 🙏", var_name: "name" } },
      { type: "set_tag", title: "Tag Wedding Lead", config: { label: "Wedding Lead", order_status: "Qualify" } },
      { type: "webhook_call", title: "Sync to Studio Sheet", config: { url: "", note: "Add your Google Sheet / Pabbly URL to auto-save date leads" } },
      { type: "text", title: "Confirm & Share Sample", config: { body: "Thank you {{name}}! 🙏 We noted your {{event_date}} event at {{city}}.\nOur lead photographer will check date availability & send our sample reel + custom quote shortly!" } },
      { type: "talk_to_agent", title: "Notify Photographer", config: { body: "" } },
      {
        type: "followup_sequence",
        title: "Date Confirm Reminder",
        config: { count: 1, steps: [{ delay_min: 180, body: "Hi {{name}} 👋 Just checking on your {{event_date}} shoot inquiry — dates fill up fast! Reply here if you'd like to lock your slot 📸" }] }
      }
    ]
  }),

  buildLinearFlow({
    id: "hotel",
    icon: "🏨",
    name: "Hotel, Resort & Homestay",
    category: "Hospitality & Stays",
    tagline: "Turn room tariff & availability chats into direct commission-free WhatsApp bookings.",
    recommended_plan: "Business",
    recommended_fee: 1999,
    advantages: [
      "Zero OTA commission — take direct room bookings straight on WhatsApp",
      "Display Room Categories (Deluxe, Cottage, Family Villa) with nightly tariffs",
      "Auto-collect Check-in Date, Number of Nights, Adults/Kids & Guest Name",
      "Tag Booking Leads, sync to Reception Sheet & share Google Maps Pin + Advance UPI link",
      "Send check-in welcome note & post-checkout Google Review reminder automatically"
    ],
    trigger: { type: "keyword", keyword: "room, booking, tariff, stay, resort, cottage, hotel", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_list",
        title: "Room Types & Tariff",
        config: {
          body: "Welcome! 🏨 We'd love to host you. Please pick a room category to check availability:",
          button_text: "Select Room",
          rows: [
            { title: "Deluxe Room", description: "AC, WiFi, Breakfast • Starting Rs 2,499/night" },
            { title: "Family Cottage", description: "Spacious 4-bed cottage • Starting Rs 4,299/night" },
            { title: "Pool View Suite", description: "Balcony view + dinner • Starting Rs 5,999/night" }
          ]
        }
      },
      { type: "ask_question", title: "Ask Check-in Date", config: { body: "Great! What is your Check-in Date? (Eg: 25-01-2027)", var_name: "checkin" } },
      { type: "ask_question", title: "Ask Nights & Guests", config: { body: "How many nights and how many guests (Adults + Kids)?", var_name: "guests" } },
      { type: "ask_question", title: "Ask Guest Name", config: { body: "Please share your Name for the reservation inquiry 🙏", var_name: "name" } },
      { type: "set_tag", title: "Tag Room Lead", config: { label: "Room Inquiry", order_status: "Qualify" } },
      { type: "webhook_call", title: "Push to Reception Sheet", config: { url: "" } },
      { type: "text", title: "Booking Confirmation Msg", config: { body: "Thank you {{name}}! 🏨\nCheck-in: {{checkin}}\nDetails: {{guests}}\nOur front desk is checking live availability and will share the UPI booking link in a moment!" } },
      { type: "talk_to_agent", title: "Assign Front Desk", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "coaching",
    icon: "🎓",
    name: "Coaching, Courses & Webinars",
    category: "Coaches & EdTech",
    tagline: "Automate webinar registrations, lead qualification, brochure PDF delivery, and class reminders.",
    recommended_plan: "Autopilot",
    recommended_fee: 3499,
    advantages: [
      "Capture student/lead Name, Goal & Batch preference automatically from Meta Ads",
      "Send Course Brochure PDF & Workshop Zoom/Registration link immediately",
      "Sync registered leads straight into your Google Sheet or CRM webhook",
      "AI Knowledge Assistant answers syllabus, fee & timing questions 24/7",
      "Automated reminder nudges boost webinar/class show-up rate"
    ],
    trigger: { type: "keyword", keyword: "course, webinar, class, join, fees, training, coaching, workshop", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      { type: "ask_question", title: "Ask Student Name", config: { body: "Welcome! 🎓 Excited to help you learn & grow.\nMay I know your Full Name?", var_name: "name" } },
      {
        type: "interactive_list",
        title: "Course / Program Menu",
        config: {
          body: "Hi {{name}}! Which program are you interested in?",
          button_text: "Choose Program",
          rows: [
            { title: "Free Live Workshop", description: "90-min live masterclass with Q&A" },
            { title: "Full Mastery Batch", description: "Complete step-by-step live mentorship" },
            { title: "1-on-1 Coaching", description: "Personal roadmap & weekly review" }
          ]
        }
      },
      { type: "ask_question", title: "Ask City / Goal", config: { body: "What is your main goal or current profession/city?", var_name: "goal" } },
      { type: "set_tag", title: "Tag Webinar Lead", config: { label: "Course Lead", order_status: "Qualify" } },
      { type: "webhook_call", title: "Sync Lead to Sheet", config: { url: "" } },
      { type: "ai_reply", title: "AI Syllabus & FAQ Helper", config: { kb: "We conduct live practical training batches with full recorded access, doubt-clearing community, and completion certificate.", body: "Thank you {{name}}! 🙏 Our counselor will share the joining link & full syllabus PDF right away. Ask any question below anytime!" } },
      {
        type: "followup_sequence",
        title: "Enrollment Reminder",
        config: { count: 1, steps: [{ delay_min: 120, body: "Hi {{name}} 👋 Seats for our upcoming batch are filling fast! Let us know if you need the enrollment link." }] }
      }
    ]
  }),

  buildLinearFlow({
    id: "clinic",
    icon: "🏥",
    name: "Clinics, Doctors & Dental",
    category: "Healthcare",
    tagline: "Book patient appointments, collect preferred date/time slots, and send clinic location & reminders.",
    recommended_plan: "Business",
    recommended_fee: 1999,
    advantages: [
      "Let patients book Morning/Evening slots on WhatsApp without endless phone calls",
      "Collect Patient Name, Problem/Department & Preferred Date automatically",
      "Check Business Hours automatically with Condition branching",
      "Share Clinic Google Map Pin & Token confirmation directly in chat",
      "Send follow-up checkup & appointment reminders effortlessly"
    ],
    trigger: { type: "keyword", keyword: "appointment, doctor, clinic, dental, book, timing, slot", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_button",
        title: "Choose Consultation",
        config: {
          body: "Hello! 🏥 Welcome to our Clinic. How can we assist you today?",
          buttons: [{ title: "Book Appointment" }, { title: "Clinic Timings" }, { title: "Talk to Reception" }]
        }
      },
      { type: "ask_question", title: "Ask Patient Name", config: { body: "Please share the Patient's Full Name:", var_name: "name" } },
      { type: "ask_question", title: "Ask Preferred Date & Slot", config: { body: "Which Date & Time slot do you prefer? (Morning 10am-1pm / Evening 5pm-8pm)", var_name: "slot" } },
      { type: "set_tag", title: "Tag Appointment", config: { label: "Appointment Req", order_status: "Qualify" } },
      { type: "webhook_call", title: "Sync to Clinic Sheet", config: { url: "" } },
      { type: "text", title: "Slot Request Received", config: { body: "Thank you {{name}}! 🙏 We received your request for {{slot}}. Our front desk will confirm your token number shortly." } },
      { type: "talk_to_agent", title: "Handover to Reception", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "salon",
    icon: "💇",
    name: "Salons, Spas & Bridal Studios",
    category: "Beauty & Wellness",
    tagline: "Book haircuts, facials & bridal slots, upsell packages, and retain regular customers.",
    recommended_plan: "Business",
    recommended_fee: 1999,
    advantages: [
      "Show Bridal, Hair, Skin & Spa rate cards clearly in interactive menus",
      "Collect preferred date, time & customer name cleanly before receptionist steps in",
      "Tag VIP & Bridal leads for targeted festive/seasonal offer broadcasts",
      "Zero commission per booking and instant Instagram + WhatsApp inbox"
    ],
    trigger: { type: "keyword", keyword: "salon, spa, bridal, facial, haircut, booking, makeup", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_list",
        title: "Salon Service Menu",
        config: {
          body: "Hello Gorgeous! 💇✨ Welcome! Which service would you like to book?",
          button_text: "Pick Service",
          rows: [
            { title: "Bridal / Engagement", description: "HD / Airbrush makeup packages" },
            { title: "Haircut & Styling", description: "Haircut, keratin, smoothening & color" },
            { title: "Facial & Spa", description: "Glow facial, cleanup & relaxing spa" }
          ]
        }
      },
      { type: "ask_question", title: "Ask Slot", config: { body: "Which Date & Time works best for your visit?", var_name: "slot" } },
      { type: "ask_question", title: "Ask Name", config: { body: "May I know your Name please?", var_name: "name" } },
      { type: "set_tag", title: "Tag Salon Booking", config: { label: "Salon Booking", order_status: "Qualify" } },
      { type: "text", title: "Confirm Request", config: { body: "Thank you {{name}}! ✨ Your slot request ({{slot}}) is received. Our stylist coordinator will confirm right away!" } },
      { type: "talk_to_agent", title: "Notify Desk", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "restaurant",
    icon: "🍽️",
    name: "Restaurants, Cafes & Cloud Kitchen",
    category: "Food & Beverage",
    tagline: "Take direct zero-commission food orders, table bookings & repeat lunch/dinner broadcasts.",
    recommended_plan: "Business",
    recommended_fee: 1999,
    advantages: [
      "Save 25%-30% aggregator commissions by taking direct WhatsApp food orders",
      "Let customers pick Dine-in, Takeaway, or Home Delivery in 1 tap",
      "Collect delivery address + dish selection cleanly inside WhatsApp",
      "Send weekend combo & festive special broadcasts to past diners"
    ],
    trigger: { type: "keyword", keyword: "menu, order, food, biryani, table, delivery, takeaway", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_button",
        title: "Order Type",
        config: {
          body: "Welcome! 🍽️ Craving something delicious? Choose how you'd like to order (Zero extra app fee!):",
          buttons: [{ title: "Home Delivery" }, { title: "Self Pickup" }, { title: "Book a Table" }]
        }
      },
      { type: "ask_question", title: "Ask Items", config: { body: "What items would you like to order today? (Please type dish names & quantity)", var_name: "order_items" } },
      { type: "ask_question", title: "Ask Address / Name", config: { body: "Please share your Name & Delivery Location / Arrival Time:", var_name: "address" } },
      { type: "set_tag", title: "Tag Food Order", config: { label: "Food Order", order_status: "New Order" } },
      { type: "text", title: "Confirm Order", config: { body: "Order received! 🍽️\nItems: {{order_items}}\nDetails: {{address}}\nOur kitchen team will share total bill & UPI link immediately!" } },
      { type: "talk_to_agent", title: "Notify Kitchen", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "realestate",
    icon: "🏠",
    name: "Real Estate, Plots & Builders",
    category: "Property & Construction",
    tagline: "Qualify plot/villa buyers by budget, share project brochures & schedule site visits automatically.",
    recommended_plan: "Autopilot",
    recommended_fee: 3499,
    advantages: [
      "Filter serious buyers automatically by Property Type & Budget range",
      "Send layout map / brochure PDF & site walkthrough video instantly",
      "Push qualified buyer leads straight to Sales CRM / Google Sheet",
      "Schedule Sunday site visits with automated location & reminder messages"
    ],
    trigger: { type: "keyword", keyword: "plot, villa, flat, house, land, price, site visit, sq ft", match_mode: "contains", phone_scope: "both", priority: 2 },
    steps: [
      {
        type: "interactive_list",
        title: "Property Options",
        config: {
          body: "Welcome! 🏠 Looking for your dream property? Select what interests you:",
          button_text: "Select Property",
          rows: [
            { title: "DTCP / RERA Plots", description: "Ready-to-build residential plots" },
            { title: "2BHK / 3BHK Villas", description: "Gated community independent homes" },
            { title: "Commercial Space", description: "Shops & highway frontage land" }
          ]
        }
      },
      { type: "ask_question", title: "Ask Budget", config: { body: "What is your approximate Budget range? (Eg: 25L - 50L)", var_name: "budget" } },
      { type: "ask_question", title: "Ask Name", config: { body: "May I know your Name please?", var_name: "name" } },
      { type: "ask_question", title: "Ask Site Visit Day", config: { body: "Which day works for your free Site Visit? (Eg: Sunday 10 AM)", var_name: "visit_day" } },
      { type: "set_tag", title: "Tag Hot Property Lead", config: { label: "Property Lead", order_status: "Qualify" } },
      { type: "set_tag", title: "Tag Site Visit Booked", config: { label: "Site Visit Booked" } },
      { type: "webhook_call", title: "Sync to Sales Sheet", config: { url: "" } },
      { type: "text", title: "Confirm Brochure & Visit", config: { body: "Thank you {{name}}! 🏠 Your Site Visit is noted for {{visit_day}}. Sending Brochure PDF, Layout Map & Google Maps Pin for your {{budget}} budget right away." } },
      { type: "talk_to_agent", title: "Assign Sales Advisor", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "ecommerce",
    icon: "🛍️",
    name: "E-Commerce, Sarees, Mobiles & D2C",
    category: "Online Shops & Retail",
    tagline: "Complete Shop-to-Shipping CRM: online store, COD order labels, India Post / courier tracking & repeat sales.",
    recommended_plan: "Business",
    recommended_fee: 1999,
    advantages: [
      "Built-in Online Store + WhatsApp Catalog + COD / Prepaid Checkout",
      "Auto-collect Delivery Address via WhatsApp Form or text",
      "Generate A4 / Thermal COD Parcel Labels & track India Post / couriers automatically",
      "Bulk update Hold / Return parcels and run zero-markup offer broadcasts"
    ],
    trigger: { type: "first_incoming", keyword: "", match_mode: "once", phone_scope: "both", priority: 3 },
    steps: [
      {
        type: "interactive_button",
        title: "Shop Welcome Menu",
        config: {
          body: "Vanakkam! 🛍️ Welcome to our Store! How can we help you today?",
          buttons: [{ title: "Browse Products" }, { title: "Track My Order" }, { title: "Talk to Support" }]
        }
      },
      { type: "ask_question", title: "Ask Product Need", config: { body: "Please tell us which product or model you are looking for! 😊", var_name: "product_interest" } },
      { type: "set_tag", title: "Tag Shop Inquiry", config: { label: "Shop Inquiry", order_status: "Qualify" } },
      { type: "text", title: "Catalog Follow-up", config: { body: "Got it! Checking stock for \"{{product_interest}}\" — our team will reply with photos & price shortly 🙏" } },
      { type: "talk_to_agent", title: "Handover to Sales", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "frames",
    icon: "🖼️",
    name: "Photo Frames & Gift Studios",
    category: "Personalized Gifts",
    tagline: "Collect customer photos automatically, share size & price charts, edit with AI & ship COD orders.",
    recommended_plan: "Autopilot",
    recommended_fee: 3499,
    advantages: [
      "Built-in Model Carousel, Frame Size Reference & automatic Photo Counter",
      "Built-in Custom Collage Designer + AI Background/Portrait Edit Studio with Watermark preview",
      "Automated COD Confirmation, Parcel Label Creator & India Post / courier tracking",
      "Full end-to-end pipeline from Ad Click to Dispatched in one dashboard"
    ],
    trigger: { type: "first_incoming", keyword: "", match_mode: "once", phone_scope: "both", priority: 3 },
    steps: [
      {
        type: "interactive_button",
        title: "Frame Studio Greeting",
        config: {
          body: "Vanakkam! 🖼️ Welcome to our Photo Frame Studio!\nCustom Birthday, Anniversary & Family Frames with Cash on Delivery available 🚚",
          buttons: [{ title: "See Models & Price" }, { title: "Custom Collage" }, { title: "Order Help" }]
        }
      },
      { type: "set_tag", title: "Tag Frame Lead", config: { label: "Frame Lead", order_status: "Qualify" } },
      { type: "talk_to_agent", title: "Ready for Models", config: { body: "" } }
    ]
  }),

  buildLinearFlow({
    id: "agency",
    icon: "💼",
    name: "Agencies, Consultants & Services",
    category: "B2B & Local Services",
    tagline: "Qualify inbound leads 24/7, answer FAQs with AI, sync to Google Sheets, and book discovery calls.",
    recommended_plan: "Autopilot",
    recommended_fee: 3499,
    advantages: [
      "Qualify Requirement, Timeline & Budget before you spend time on a call",
      "Condition branching routes Office Hours inquiries to live team & night leads to AI",
      "Sync every captured lead automatically to Google Sheets / CRM Webhook",
      "Send Calendar / Consultation link & follow-up sequence on autopilot"
    ],
    trigger: { type: "keyword", keyword: "service, quote, price, details, consulting, agency, hi, hello", match_mode: "contains", phone_scope: "both", priority: 4 },
    steps: [
      { type: "ask_question", title: "Ask Name", config: { body: "Hello! 👋 Thank you for reaching out. May I know your Name?", var_name: "name" } },
      { type: "ask_question", title: "Ask Requirement", config: { body: "Nice to meet you {{name}}! Briefly share what service or solution you are looking for:", var_name: "requirement" } },
      { type: "ask_question", title: "Ask Budget / City", config: { body: "Which city is your business in & what timeline are you targeting?", var_name: "city" } },
      { type: "set_tag", title: "Tag Qualified Lead", config: { label: "Hot Lead", order_status: "Qualify" } },
      { type: "webhook_call", title: "Push Lead to CRM/Sheet", config: { url: "" } },
      { type: "ai_reply", title: "AI Consultation Helper", config: { kb: "We deliver fast, reliable digital & service solutions with transparent pricing and dedicated support.", body: "Thank you {{name}}! 🙏 We've logged your request for \"{{requirement}}\" ({{city}}). Our specialist will connect with you shortly!" } },
      { type: "talk_to_agent", title: "Assign Consultant", config: { body: "" } }
    ]
  })
];

const LANDING_ORDER = ["ecommerce", "hotel", "coaching", "clinic", "realestate", "salon", "restaurant", "agency", "wedding", "frames"];

export function publicIndustrySummary() {
  return [...INDUSTRY_PACKS]
    .sort((a, b) => {
      const ia = LANDING_ORDER.indexOf(a.id);
      const ib = LANDING_ORDER.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    })
    .map(p => ({
      id: p.id,
      icon: p.icon,
      name: p.name,
      category: p.category,
      tagline: p.tagline,
      recommended_plan: p.recommended_plan,
      recommended_fee: p.recommended_fee,
      advantages: p.advantages
    }));
}
