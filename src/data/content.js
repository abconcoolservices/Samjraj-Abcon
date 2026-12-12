// Page text. Icons are lucide-react names mapped in the components.

export const highlights = [
  { icon: "zap", title: "Same-Day", text: "Service" },
  { icon: "shield", title: "Trained &", text: "Experienced Technicians" },
  { icon: "award", title: "All Major", text: "Brands" },
  { icon: "pin", title: "Bandra West", text: "& Nearby Areas" },
];

// Services live in data/services.js

// AMC plans. No prices on purpose: confirm them with the owner before adding a `price`.
export const amcPlans = [
  {
    name: "Basic",
    for: "Homes with 1–2 ACs",
    visits: "2 services / year",
    features: ["2 scheduled jet-cleaning services", "Filter, coil & drain cleaning", "Cooling & gas pressure check", "Phone & WhatsApp support"],
  },
  {
    name: "Standard",
    for: "Families & small offices",
    visits: "3 services / year",
    popular: true,
    features: [
      "3 scheduled jet-cleaning services",
      "Filter, coil, blower & drain cleaning",
      "Gas pressure & leak check every visit",
      "Priority booking for breakdowns",
      "Phone & WhatsApp support",
    ],
  },
  {
    name: "Premium",
    for: "Shops, offices & commercial",
    visits: "4 services / year",
    features: [
      "4 scheduled jet-cleaning services",
      "Complete indoor & outdoor unit care",
      "Gas, PCB & electrical health check",
      "Priority same-day breakdown visits",
      "Multiple-AC & site plans",
      "Dedicated support number",
    ],
  },
];

export const amcBenefits = [
  { icon: "snow", title: "Better Cooling", text: "Keep your AC's cooling performance at its best." },
  { icon: "zap", title: "Lower Repair Cost", text: "Prevent major breakdowns with regular care." },
  { icon: "calendar", title: "Longer AC Life", text: "Increase the lifespan of your air conditioner." },
  { icon: "shield", title: "Peace of Mind", text: "Hassle-free service with priority support." },
];

// About page values (no made-up numbers: add real stats here when you have them)
export const values = [
  { icon: "shield", title: "Honest Pricing", text: "We explain the problem and the cost before starting any work." },
  { icon: "award", title: "Skilled Technicians", text: "Trained on all major brands, split & window, inverter & non-inverter." },
  { icon: "zap", title: "Quick Response", text: "Same-day visits across Bandra West and nearby areas." },
  { icon: "tools", title: "Genuine Parts", text: "Quality spares and a neat, clean finish on every job." },
];

export const reasons = [
  "Experienced & Trained Technicians",
  "Genuine Parts & Reliable Repairs",
  "Quick Response & Same-Day Service",
  "Transparent & Affordable Pricing",
  "Residential, Commercial & Shop Service",
  "Annual Maintenance (AMC) Plans",
];

export const amcPerks = [
  { icon: "gear", label: ["Regular", "Servicing"] },
  { icon: "snow", label: ["Better", "Cooling"] },
  { icon: "calendar", label: ["Longer", "AC Life"] },
];

// Extra questions for the /faqs page (the home page shows `faqs` only)
export const moreFaqs = {
  "Booking & Visit": [
    {
      q: "Service book kaise karein?",
      a: "Humein call karein ya WhatsApp par message karein — apna area, AC type aur problem batayein. Hum visit ka time confirm kar denge.",
    },
    {
      q: "Kya aap Sunday ko bhi aate hain?",
      a: "Ji haan, slot available hone par weekend par bhi visit karte hain. Pehle call karke time confirm kar lein.",
    },
    {
      q: "Kaun-kaun se areas cover karte hain?",
      a: "Bandra West aur aas-paas ke areas jaise Khar, Santacruz, Mahim aur Bandra East.",
    },
  ],
  "Pricing & Payment": [
    {
      q: "Charges kaise pata chalenge?",
      a: "Technician AC check karke problem aur kharcha pehle batata hai. Aapki haan ke baad hi kaam shuru hota hai.",
    },
    {
      q: "Payment kaise kar sakte hain?",
      a: "Kaam hone ke baad cash ya UPI se payment kar sakte hain.",
    },
  ],
};

export const faqs = [
  {
    q: "Kya aap sabhi brands ke AC repair karte hain?",
    a: "Ji haan, hum Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star aur sabhi major brands ke Split aur Window AC ki servicing aur repairing karte hain.",
  },
  {
    q: "Kya same-day AC service available hai?",
    a: "Ji haan, hum Bandra West, Mumbai aur nearby areas mein fast aur same-day doorstep AC service provide karte hain.",
  },
  {
    q: "Aap kaun-kaun si AC services dete hain?",
    a: "Hum AC Jet Cleaning, AC Gas Filling, PCB & Cooling Repair, Water Leakage Solution, aur New/Old AC Installation & Shifting ki suvidha dete hain.",
  },
  {
    q: "Kya aapke paas AC maintenance (AMC) plans hain?",
    a: "Ji haan, hum ghar, office aur dukaanon ke liye affordable Annual Maintenance Contracts (AMC) bhi offer karte hain.",
  },
];
