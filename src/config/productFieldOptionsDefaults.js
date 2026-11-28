/** Keys stored in ProductFieldOptions and exposed to sellers. */
export const PRODUCT_FIELD_KEYS = [
  "brand",
  "color",
  "powerRating",
  "capacity",
  "voltage",
  "material",
  "energyRating",
  "warranty",
  "dimensions",
  "careInstructions",
  "safetyNotes",
];

export const PRODUCT_FIELD_LABELS = {
  brand: "Brand",
  color: "Colour",
  powerRating: "Power rating",
  capacity: "Capacity",
  voltage: "Voltage",
  material: "Material / body",
  energyRating: "Energy rating",
  warranty: "Warranty",
  dimensions: "Dimensions",
  careInstructions: "Care instructions",
  safetyNotes: "Safety notes",
};

/** Starter lists for home appliance catalogues — admin can edit anytime. */
export const DEFAULT_PRODUCT_FIELD_OPTIONS = {
  brand: [
    "Hommywell",
    "Generic",
    "Bajaj",
    "Havells",
    "Orient",
    "Crompton",
    "Usha",
    "Philips",
    "Symphony",
    "V-Guard",
  ],
  color: [
    "White",
    "Black",
    "Grey",
    "Silver",
    "Ivory",
    "Beige",
    "Blue",
    "Red",
    "Brown",
    "Multi-colour",
  ],
  powerRating: [
    "15W",
    "40W",
    "60W",
    "75W",
    "100W",
    "500W",
    "1000W",
    "1200W",
    "1500W",
    "2000W",
    "2500W",
    "3000W",
  ],
  capacity: [
    "3L",
    "6L",
    "10L",
    "15L",
    "25L",
    "35L",
    "Pack of 2",
    "Pack of 4",
    "Pack of 6",
    "Single unit",
  ],
  voltage: ["220-240V AC", "230V AC", "12V DC", "Battery operated"],
  material: [
    "ABS plastic",
    "Metal body",
    "Stainless steel",
    "Mild steel",
    "Aluminium",
    "Ceramic coated",
    "Plastic + metal",
  ],
  energyRating: [
    "1 Star",
    "2 Star",
    "3 Star",
    "4 Star",
    "5 Star",
    "BEE compliant",
    "Not rated",
  ],
  warranty: [
    "6 months",
    "1 year",
    "2 years",
    "3 years",
    "1 year + 1 year extended",
    "Manufacturer warranty as applicable",
  ],
  dimensions: [
    "Compact",
    "Standard",
    "Large",
    "See product images for size",
  ],
  careInstructions: [
    "Wipe with a dry cloth",
    "Unplug before cleaning",
    "Do not immerse in water",
    "Clean filters regularly",
    "Use soft damp cloth only",
  ],
  safetyNotes: [
    "Keep away from water",
    "Do not cover while in use",
    "Use grounded power outlet",
    "Tip-over protection recommended",
    "Adult supervision required",
    "Follow local electrical safety norms",
  ],
};

export function normalizeOptionList(values) {
  if (!Array.isArray(values)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of values) {
    const v = String(raw ?? "").trim();
    if (!v) continue;
    const key = v.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(v);
  }
  return out;
}

export function normalizeOptionsObject(input) {
  const base = {};
  for (const key of PRODUCT_FIELD_KEYS) {
    base[key] = normalizeOptionList(input?.[key] ?? DEFAULT_PRODUCT_FIELD_OPTIONS[key]);
  }
  return base;
}
