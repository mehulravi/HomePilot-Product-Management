export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const expenses = [
  {
    id: "electrical",
    name: "Electrical work",
    min: 15000,
    max: 25000,
    description: "Extra points, wiring and light fittings",
  },
  {
    id: "site",
    name: "Site adjustments",
    min: 10000,
    max: 20000,
    description: "Changes discovered after measurements",
  },
  {
    id: "materials",
    name: "Material upgrades",
    min: 20000,
    max: 35000,
    description: "Higher-grade finishes and hardware",
  },
  {
    id: "civil",
    name: "Civil work",
    min: 15000,
    max: 30000,
    description: "Minor wall, flooring or plumbing changes",
  },
];
export function costRange(selected: string[]) {
  return expenses
    .filter((e) => selected.includes(e.id))
    .reduce((r, e) => ({ min: r.min + e.min, max: r.max + e.max }), { min: 600000, max: 600000 });
}
export const priorities = [
  "Budget",
  "Durability",
  "Modern design",
  "Storage",
  "Maintenance",
  "Premium finish",
];
export const members = ["You", "Spouse", "Father", "Mother"];
export function familySummary(family: Record<string, string[]>) {
  const counts = priorities.map((name) => ({
    name,
    count: members.filter((m) => family[m]?.includes(name)).length,
  }));
  return {
    shared: counts.filter((p) => p.count >= 2),
    discussion: counts.filter((p) => p.count === 1),
  };
}
export const specs = [
  "Material grade",
  "Hardware",
  "Dimensions",
  "Installation",
  "Warranty",
  "Exclusions",
];
export const baseSpecs = [
  "BWR plywood, laminate finish",
  "Soft-close, branded hardware",
  "Kitchen 12 ft; wardrobe 7 × 6 ft",
  "Included; civil work extra",
  "5-year illustrative coverage",
  "Electrical, civil work, appliances",
];
export const alternativeSpecs = [
  "Commercial plywood, laminate finish",
  "Standard hinges; brand unspecified",
  "Kitchen 10 ft; wardrobe unspecified",
  "Installation unspecified",
  "1 year; scope unspecified",
  "Not specified",
];
export function comparisonGaps(values: string[]) {
  return specs.flatMap((name, i) =>
    !values[i]?.trim() || /unspecified|not specified/i.test(values[i] ?? "")
      ? [`${name}: ask for written details and scope.`]
      : values[i] !== baseSpecs[i]
        ? [`${name}: confirm equivalent specifications with both providers.`]
        : [],
  );
}
export interface DemoState {
  budget: number;
  expenses: string[];
  family: Record<string, string[]>;
  alternative: string[];
  alternativeAmount: number;
  compared: boolean;
  visited: string[];
  rehearsal: Record<string, string>;
  homes: string[];
  concerns: string[];
  chat: { role: "user" | "assistant"; text: string }[];
  language: string;
}
export const initialState: DemoState = {
  budget: 650000,
  expenses: [],
  family: {},
  alternative: [...alternativeSpecs],
  alternativeAmount: 480000,
  compared: false,
  visited: [],
  rehearsal: {},
  homes: [],
  concerns: [],
  chat: [],
  language: "English",
};
export const scenarios = [
  {
    id: "design",
    name: "A design change",
    situation: "You love the final design, but now want a larger wardrobe. What would you do?",
    options: [
      {
        title: "Ask for a revised scope first",
        effect:
          "A written revision can clarify the additional price and timeline before you approve. Ask which earlier items are replaced.",
      },
      {
        title: "Approve the change immediately",
        effect:
          "You may move faster, but the additional cost and lead time remain unclear. Ask for written confirmation before work begins.",
      },
    ],
  },
  {
    id: "measurement",
    name: "Measurement adjustments",
    situation: "The measured kitchen wall is shorter than the original plan. How do you respond?",
    options: [
      {
        title: "Review the revised drawing",
        effect:
          "Check storage capacity, appliance clearance and revised quantities. Ask whether the quotation changes before approving.",
      },
      {
        title: "Keep the original layout",
        effect:
          "The layout may not fit the site. Request a feasibility check; fabrication could otherwise need rework.",
      },
    ],
  },
  {
    id: "material",
    name: "Material availability",
    situation: "Your chosen laminate is unavailable. The designer suggests a substitute.",
    options: [
      {
        title: "Compare the substitute sample",
        effect:
          "Check grade, finish, price and availability side by side. Record the agreed substitute in the specifications.",
      },
      {
        title: "Wait for the original finish",
        effect:
          "You preserve your preference, but delivery could move. Request an estimated availability date and consider a backup.",
      },
    ],
  },
  {
    id: "payment",
    name: "A payment milestone",
    situation: "You are asked to make the next payment before production. What would you check?",
    options: [
      {
        title: "Review the agreed milestone",
        effect:
          "Match the request to your own written contract, approved design and payment schedule. Ask about cancellation and refund terms.",
      },
      {
        title: "Pay before reviewing the scope",
        effect:
          "Unresolved details could become harder to change. Pause to confirm the deliverables, amount and terms in writing.",
      },
    ],
  },
];
export function saathiReply(text: string, language: string) {
  const t = text.toLowerCase();
  const topic = /budget|cost|price|पैस|बजट|खर्च|mehenga|paisa/.test(t)
    ? "budget"
    : /material|plywood|hardware|लकड़ी|सामग्री/.test(t)
      ? "material"
      : /family|spouse|परिवार|gharwale/.test(t)
        ? "family"
        : /book|payment|बुक|भुगतान/.test(t)
          ? "booking"
          : /compar|provider|quote|quotation|तुलना|कोट/.test(t)
            ? "quote"
            : "general";
  const replies: Record<string, string[]> = {
    budget: [
      "Start with your comfortable limit, not just the quoted amount. In this demo, ₹6 lakh leaves ₹50,000 within a ₹6.5 lakh budget. Use FutureProof to explore extras, then ask your designer which are actually needed.",
      "पहले अपनी सहज बजट सीमा तय करें। इस डेमो में ₹6 लाख की कोटेशन और ₹6.5 लाख के बजट में ₹50,000 का अंतर है। FutureProof में अतिरिक्त खर्च देखें और डिज़ाइनर से वास्तविक ज़रूरत की पुष्टि करें।",
      "Pehle apna comfortable budget decide karein. Is demo mein ₹6 lakh quote aur ₹6.5 lakh budget ke beech ₹50,000 hai. FutureProof mein extras check karein, phir designer se actual costs verify karein.",
    ],
    material: [
      "Ask for the exact plywood grade, thickness, finish and hardware brand in writing. Compare the same specifications, not just labels such as “premium”. Quote DNA helps surface these differences.",
      "प्लाईवुड की ग्रेड, मोटाई, फिनिश और हार्डवेयर ब्रांड लिखित में पूछें। केवल “प्रीमियम” नाम के बजाय समान स्पेसिफिकेशन की तुलना करें। Quote DNA मदद कर सकता है।",
      "Plywood grade, thickness, finish aur hardware brand written mein maangein. Sirf “premium” label nahi, same specifications compare karein. Quote DNA mein differences dekh sakte hain.",
    ],
    family: [
      "Give every family member a chance to pick their top priorities. Start with what you share, then discuss trade-offs such as finish versus budget. Consensus can help you prepare a household brief.",
      "हर सदस्य को अपनी प्राथमिकताएँ चुनने दें। साझा पसंद से शुरुआत करें, फिर बजट और फिनिश जैसे समझौतों पर चर्चा करें। Consensus में परिवार की पसंद का सार बना सकते हैं।",
      "Har family member ko priorities choose karne dein. Common choices se shuru karein, phir budget aur finish ke trade-offs discuss karein. Consensus aapka family brief bana sakta hai.",
    ],
    booking: [
      "Before committing, review the approved scope, exclusions, payment milestones and cancellation terms in your own written agreement. Decision Rehearsal explores possible situations; it does not represent any provider’s official policy.",
      "कमिटमेंट से पहले लिखित समझौते में स्कोप, अतिरिक्त खर्च, भुगतान चरण और रद्द करने की शर्तें देखें। Decision Rehearsal केवल उदाहरण है, किसी प्रदाता की आधिकारिक नीति नहीं।",
      "Commit karne se pehle written agreement mein scope, exclusions, payment milestones aur cancellation terms check karein. Decision Rehearsal sirf simulation hai, official provider policy nahi.",
    ],
    quote: [
      "A lower quotation is not automatically better or worse. Check material, hardware, dimensions, installation, warranty and exclusions with both providers. Ask each for an itemised, like-for-like quote using Quote DNA.",
      "कम कीमत अपने आप बेहतर या खराब नहीं होती। दोनों प्रदाताओं से सामग्री, हार्डवेयर, आकार, इंस्टॉलेशन, वारंटी और अतिरिक्त खर्च की समान तुलना माँगें। Quote DNA में अंतर देख सकते हैं।",
      "Lower quote automatically better ya worse nahi hota. Dono providers se material, hardware, dimensions, installation, warranty aur exclusions compare karein. Quote DNA se like-for-like questions milenge.",
    ],
    general: [
      "I can help with budgets, materials, quotation comparisons, family priorities and booking questions. I’m a local Demo Assistant, not live AI. Tell me which part of your interior decision you’re unsure about.",
      "मैं बजट, सामग्री, कोटेशन तुलना, परिवार की पसंद और बुकिंग के सवालों में मदद कर सकती हूँ। मैं स्थानीय Demo Assistant हूँ, लाइव AI नहीं। अपनी चिंता बताइए।",
      "Main budgets, materials, quote comparison, family priorities aur booking questions mein help kar sakti hoon. Main local Demo Assistant hoon, live AI nahi. Aapko kis decision mein doubt hai?",
    ],
  };
  const detected = /[\u0900-\u097f]/.test(text)
    ? 1
    : /\b(kya|kaise|hai|karein|mera|mujhe|paisa|gharwale)\b/.test(t)
      ? 2
      : language === "Hindi"
        ? 1
        : language === "Hinglish"
          ? 2
          : 0;
  return replies[topic]?.[detected] ?? replies["general"]?.[0] ?? "";
}
