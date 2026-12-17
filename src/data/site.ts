// Single source of truth for business details — taken from the CETC visiting card.
export const siteConfig = {
  name: "Creative ECM Training Centre & Workshop",
  shortName: "CETC",
  tagline: "Learn. Repair. Program.",
  description:
    "Creative ECM Training Centre & Workshop in Sakri, Bihar — hands-on training and workshop service for car scanning, ECM repair, ECU programming, key coding, air bag programming, sensor testing and wiring checking.",
  // Set NEXT_PUBLIC_SITE_URL in .env when you have your real domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  director: { name: "Er. Zeeshan Reza", role: "Director" },
  phones: [
    { display: "+91 87092 68489", tel: "+918709268489" },
    { display: "+91 77820 05982", tel: "+917782005982" },
  ],
  // wa.me number for the enquiry form (digits only, with country code).
  // Change this if your WhatsApp is on a different number.
  whatsapp: "918709268489",
  address: {
    street: "NH-57, Narpati Nagar",
    locality: "Sakri",
    region: "Bihar",
    postalCode: "847239",
    country: "IN",
    oneLine: "NH-57, Narpati Nagar, Sakri, Bihar - 847239",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Creative+ECM+Training+Centre+%26+Workshop+Sakri+Bihar",
  mapsEmbed:
    "https://www.google.com/maps?q=Creative+ECM+Training+Centre+%26+Workshop+Sakri+Bihar&output=embed",
  social: {
    youtube: "https://www.youtube.com/@creativeecmtraining2115",
  },
  youtubeHandle: "@creativeecmtraining2115",
};

export const stats = [
  { value: "6", label: "Core car-electronics services" },
  { value: "2-in-1", label: "Training centre + workshop" },
  { value: "Hands-on", label: "Practical, bench-level learning" },
  { value: "NH-57", label: "Easy to reach, Sakri (Bihar)" },
];

export const values = [
  {
    title: "Practical First",
    description: "Learn on real ECMs, ECUs and scanners — not just slides.",
  },
  {
    title: "Honest Diagnosis",
    description: "We find the actual fault before we recommend any repair.",
  },
  {
    title: "Workshop Quality",
    description: "Careful bench work, clean soldering and proper testing.",
  },
  {
    title: "Learner Support",
    description: "Clear, patient guidance for beginners and working mechanics alike.",
  },
  {
    title: "Modern Tools",
    description: "Scanners, programmers and test equipment used in real garages.",
  },
  {
    title: "Always Learning",
    description: "Vehicle electronics keep changing, and so does our training.",
  },
];
