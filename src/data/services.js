// One entry per service. Used by the home page cards, /services and /services/[slug].
// `card` = image key in data/images.js (small card + overview photo); `hero` = photo at the top of the service page.

export const services = [
  {
    slug: "ac-jet-cleaning",
    card: "jetCleaning",
    hero: "/images/pages/jet-cleaning-setup.webp",
    icon: "spray",
    title: "AC Jet Cleaning",
    short: "Deep cleaning for better cooling & long life.",
    tagline: "Deep foam & high-pressure jet wash for split and window ACs.",
    intro:
      "Dust, mould and grime on the filters, coil and blower slowly choke your AC. Our jet cleaning washes all of it out with a high-pressure pump and coil cleaner, so your AC cools faster, uses less power and the air smells fresh again.",
    includes: [
      "Filter removal, wash & dry",
      "High-pressure jet wash of the cooling coil",
      "Blower & fan cleaning",
      "Drain tray and drain pipe flush",
      "Outdoor unit condenser wash",
      "Cooling & airflow check after service",
    ],
    signs: [
      { title: "Weak cooling", text: "Room takes too long to cool down." },
      { title: "Bad smell", text: "Musty smell when the AC starts." },
      { title: "High bill", text: "Electricity bill is higher than usual." },
      { title: "Dusty air", text: "Dust or black spots near the vents." },
    ],
    faqs: [
      {
        q: "Jet cleaning kitni baar karwani chahiye?",
        a: "Mumbai ki dust aur humidity mein saal mein kam se kam 2 baar — garmi se pehle aur monsoon ke baad.",
        qEn: "How often should I get jet cleaning done?",
        aEn: "With Mumbai's dust and humidity, at least twice a year: before summer and after the monsoon.",
      },
      {
        q: "Kya jet cleaning se ghar mein paani girta hai?",
        a: "Nahi, hum AC ke neeche cleaning cover/bag lagate hain, jisse saara paani usi mein jaata hai.",
        qEn: "Will jet cleaning spill water inside my home?",
        aEn: "No, we fit a cleaning cover below the AC, so all the water collects in it.",
      },
      {
        q: "Kitna time lagta hai?",
        a: "Ek split AC ki jet cleaning mein lagbhag 45–60 minute lagte hain.",
        qEn: "How long does it take?",
        aEn: "Jet cleaning one split AC takes about 45–60 minutes.",
      },
    ],
  },
  {
    slug: "ac-gas-filling",
    card: "gasFilling",
    hero: "/images/pages/gas-filling-hero.webp",
    heroAspect: "aspect-[5/4]", // the photo is square, so give it a taller frame
    heroPosition: "object-[center_55%]",
    icon: "snow",
    title: "AC Gas Filling",
    short: "Refill & leak check for optimal cooling.",
    tagline: "Leak check, repair and correct-pressure gas refill.",
    intro:
      "If your AC runs but the air isn't cold, low refrigerant is the usual reason. We first find and fix the leak, then refill the right gas (R32, R410A or R22) to the correct pressure using gauges — so the cooling lasts.",
    includes: [
      "Pressure check with manifold gauges",
      "Leak detection on pipes & joints",
      "Leak repair / brazing where needed",
      "Vacuum of the system",
      "Refill with the correct refrigerant",
      "Cooling & current test after refill",
    ],
    signs: [
      { title: "Warm air", text: "AC fan runs but air is not cold." },
      { title: "Ice on pipes", text: "Frost on the copper pipe or coil." },
      { title: "Hissing sound", text: "Hissing or bubbling near the unit." },
      { title: "Long running", text: "Compressor runs nonstop without cooling." },
    ],
    faqs: [
      {
        q: "AC mein gas kaise khatam hoti hai?",
        a: "Gas khud khatam nahi hoti — kahin leak hota hai. Isliye hum pehle leak dhoondh ke theek karte hain, phir gas bharte hain.",
        qEn: "How does AC gas run out?",
        aEn: "Gas does not get used up on its own; there is a leak somewhere. So we first find and fix the leak, then refill the gas.",
      },
      {
        q: "Kaun si gas bharte ho?",
        a: "Aapke AC model ke hisaab se R32, R410A ya R22 — jo company recommend karti hai wahi.",
        qEn: "Which gas do you fill?",
        aEn: "R32, R410A or R22, depending on your AC model, as recommended by the manufacturer.",
      },
      {
        q: "Gas filling ke baad cooling kab tak rahegi?",
        a: "Agar leak sahi se theek ho gaya hai to gas saalon tak chalti hai; sirf regular servicing zaroori hai.",
        qEn: "How long will the cooling last after gas filling?",
        aEn: "If the leak is properly fixed, the gas lasts for years. You only need regular servicing.",
      },
    ],
  },
  {
    slug: "pcb-cooling-repair",
    card: "pcbRepair",
    hero: "/images/pages/pcb-repair-hero.webp",
    icon: "chip",
    title: "PCB & Cooling Repair",
    short: "Expert repair for PCB, fan, compressor & cooling issues.",
    tagline: "Board-level PCB repair, compressor, fan motor & sensor fixes.",
    intro:
      "AC not turning on, blinking lights, error codes or tripping? Our technicians diagnose the PCB, sensors, capacitor, fan motor and compressor with proper tools and repair at board level wherever possible — replacing parts only when they really need it.",
    includes: [
      "Error code & fault diagnosis",
      "Indoor / outdoor PCB repair",
      "Capacitor & relay replacement",
      "Fan motor & blower repair",
      "Compressor & thermostat check",
      "Sensor and remote issues",
    ],
    signs: [
      { title: "Not starting", text: "AC doesn't turn on or turns off by itself." },
      { title: "Error code", text: "Blinking lights or error code on display." },
      { title: "Loud noise", text: "Grinding, buzzing or rattling sound." },
      { title: "Tripping", text: "MCB or stabilizer trips when AC starts." },
    ],
    faqs: [
      {
        q: "Kya PCB repair ho sakta hai ya naya lagana padega?",
        a: "Zyada tar cases mein PCB repair ho jaata hai. Agar board repair ke layak nahi hai tabhi replacement suggest karte hain.",
        qEn: "Can the PCB be repaired, or does it need replacing?",
        aEn: "In most cases the PCB can be repaired. We suggest replacement only if the board is beyond repair.",
      },
      {
        q: "Inverter AC ka PCB bhi repair karte ho?",
        a: "Ji haan, hum inverter aur non-inverter dono AC ke PCB repair karte hain.",
        qEn: "Do you repair inverter AC PCBs too?",
        aEn: "Yes, we repair PCBs of both inverter and non-inverter ACs.",
      },
      {
        q: "Repair mein kitna time lagta hai?",
        a: "Chhoti problem usi visit mein theek ho jaati hai. Board-level repair mein 1–2 din lag sakte hain.",
        qEn: "How long does a repair take?",
        aEn: "Small problems are fixed in the same visit. Board-level repair can take 1–2 days.",
      },
    ],
  },
  {
    slug: "water-leakage-solution",
    card: "waterLeakage",
    hero: "/images/pages/water-leakage-hero.webp",
    icon: "drop",
    title: "Water Leakage Solution",
    short: "Identify & fix leakage problems quickly.",
    tagline: "Stop water dripping from your indoor unit — for good.",
    intro:
      "Water dripping from the indoor unit can damage walls, furniture and the AC itself. It usually comes from a blocked drain pipe, dirty coil, wrong slope or low gas. We find the real cause and fix it properly instead of just wiping it dry.",
    includes: [
      "Drain pipe blockage clearing",
      "Drain tray cleaning",
      "Indoor unit level & slope correction",
      "Coil cleaning to stop overflow",
      "Ice / low-gas check",
      "Drain pipe re-routing if required",
    ],
    signs: [
      { title: "Dripping water", text: "Water drops from the indoor unit." },
      { title: "Wet wall", text: "Damp patches or marks on the wall." },
      { title: "Gurgling sound", text: "Water sound inside the unit." },
      { title: "Ice formation", text: "Ice on the coil that melts later." },
    ],
    faqs: [
      {
        q: "AC se paani kyun girta hai?",
        a: "Aksar drain pipe block hone, coil gandi hone, unit ka level galat hone ya gas kam hone ki wajah se.",
        qEn: "Why does water drip from the AC?",
        aEn: "Usually because of a blocked drain pipe, a dirty coil, an indoor unit that is not level, or low gas.",
      },
      {
        q: "Kya yeh usi din theek ho jaata hai?",
        a: "Ji haan, zyada tar leakage problems ek hi visit mein theek ho jaati hain.",
        qEn: "Can it be fixed the same day?",
        aEn: "Yes, most leakage problems are fixed in a single visit.",
      },
      {
        q: "Kya paani girna AC ke liye nuksaan hai?",
        a: "Haan, lambe time tak paani girne se PCB aur wall dono kharab ho sakte hain — isliye jaldi theek karwana chahiye.",
        qEn: "Is water leakage harmful for the AC?",
        aEn: "Yes, leakage over a long time can damage both the PCB and the wall, so get it fixed soon.",
      },
    ],
  },
  {
    slug: "ac-installation",
    card: "installation",
    hero: "/images/pages/installation-hero.webp",
    icon: "tools",
    title: "AC Installation",
    short: "New AC installation with proper setup.",
    tagline: "Safe, neat installation of split & window ACs.",
    intro:
      "A good installation decides how well your AC will cool for years. We mount the indoor and outdoor units at the right height and level, lay copper piping neatly, vacuum the lines and test everything before we leave — with a clean finish on your wall.",
    includes: [
      "Site survey & best position advice",
      "Indoor unit wall mounting",
      "Outdoor unit stand / bracket fitting",
      "Copper piping, insulation & drain pipe",
      "Vacuum & leak test",
      "Full cooling test & demo",
    ],
    signs: [
      { title: "New AC", text: "Just bought a new split or window AC." },
      { title: "New home", text: "Moving in and need ACs set up." },
      { title: "Old fitting", text: "Existing installation looks unsafe." },
      { title: "Office / shop", text: "Multiple ACs for a commercial space." },
    ],
    faqs: [
      {
        q: "Kya aap sabhi brands ka AC install karte ho?",
        a: "Ji haan, Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star aur baaki sabhi brands.",
        qEn: "Do you install all AC brands?",
        aEn: "Yes: Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star and all other brands.",
      },
      {
        q: "Copper pipe aur stand aap laate ho?",
        a: "Ji haan, zaroorat ke hisaab se copper pipe, insulation, stand aur drain pipe hum la sakte hain.",
        qEn: "Do you bring the copper pipe and stand?",
        aEn: "Yes, we can bring copper pipe, insulation, a stand and drain pipe as required.",
      },
      {
        q: "Installation mein kitna time lagta hai?",
        a: "Ek split AC ki normal installation mein lagbhag 2–3 ghante lagte hain.",
        qEn: "How long does installation take?",
        aEn: "A standard split AC installation takes about 2–3 hours.",
      },
    ],
  },
  {
    slug: "ac-shifting",
    card: "shifting",
    hero: "/images/pages/shifting-hero.webp",
    icon: "swap",
    title: "AC Shifting",
    short: "Safe and professional AC uninstallation & relocation.",
    tagline: "Uninstall, move and reinstall your AC without losing gas.",
    intro:
      "Moving home or office? We pump down the gas into the outdoor unit, uninstall carefully, pack the units and reinstall them at your new place — so your AC works just like before, without damage or gas loss.",
    includes: [
      "Gas pump-down before removal",
      "Careful uninstallation of both units",
      "Safe packing of pipes & units",
      "Reinstallation at the new location",
      "Extra copper piping if needed",
      "Leak & cooling test after shifting",
    ],
    signs: [
      { title: "Home shifting", text: "Moving to a new flat or house." },
      { title: "Room change", text: "Want the AC in a different room." },
      { title: "Office move", text: "Relocating office or shop ACs." },
      { title: "Renovation", text: "Need AC removed during repair work." },
    ],
    faqs: [
      {
        q: "Shifting mein gas nikal jaati hai kya?",
        a: "Nahi, hum pehle pump-down karke gas outdoor unit mein band kar dete hain, jisse gas bachi rehti hai.",
        qEn: "Is gas lost during shifting?",
        aEn: "No, we first pump down the gas into the outdoor unit, so it stays inside.",
      },
      {
        q: "Kya sirf uninstallation bhi karte ho?",
        a: "Ji haan, aap sirf uninstallation ya sirf reinstallation bhi book kar sakte hain.",
        qEn: "Do you do only uninstallation too?",
        aEn: "Yes, you can book just uninstallation or just reinstallation.",
      },
      {
        q: "Naye ghar mein extra pipe lagegi?",
        a: "Agar nayi jagah ki doori zyada hai to extra copper pipe lag sakti hai — visit pe bata dete hain.",
        qEn: "Will extra pipe be needed at the new home?",
        aEn: "If the distance at the new place is longer, extra copper pipe may be needed. We will confirm during the visit.",
      },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// How a booking works — shown on several pages
export const processSteps = [
  { title: "Call or WhatsApp", text: "Tell us your AC problem and address.", image: "/images/pages/step-1-booking.webp" },
  { title: "Technician visits", text: "A trained technician reaches your doorstep.", image: "/images/pages/step-2-visit.webp" },
  { title: "Diagnosis", text: "We check the AC and explain the issue & cost first.", image: "/images/pages/step-3-diagnosis.webp" },
  { title: "Fixed & tested", text: "Work is done and the cooling is tested in front of you.", image: "/images/pages/step-4-fixed.webp" },
];

// Common problems → which page fixes them
export const symptoms = [
  { title: "Water Leaking", text: "Water dripping from the indoor unit.", image: "/images/pages/symptom-water-leaking.webp", slug: "water-leakage-solution" },
  { title: "Warm Air", text: "AC runs but the air isn't cold.", image: "/images/pages/symptom-warm-air.webp", slug: "ac-gas-filling" },
  { title: "Loud Noise", text: "Rattling, buzzing or grinding sounds.", image: "/images/pages/symptom-loud-noise.webp", slug: "pcb-cooling-repair" },
  { title: "Bad Smell", text: "Musty smell from the vents.", image: "/images/pages/symptom-bad-smell.webp", slug: "ac-jet-cleaning" },
];
