export const BRAND = "Bloom & Petal";
export const MIN_KG = 0.5;
export const KG_PRESETS = [0.5, 1, 2, 5] as const;
export const DELIVERY_FEE = 14;
export const FREE_DELIVERY_THRESHOLD = 180;
export const TIME_SLOTS = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
] as const;

export const FLOWER_TYPES = [
  "Roses",
  "Lilies",
  "Peonies",
  "Mixed Bouquets",
  "Seasonal",
  "Exotic",
  "Fillers",
] as const;

export const FLOWER_COLORS = [
  "Red",
  "White",
  "Pink",
  "Yellow",
  "Purple",
  "Orange",
  "Mixed",
  "Green",
] as const;

export const OCCASIONS = [
  "Wedding",
  "Birthday",
  "Funeral",
  "Anniversary",
  "Romance",
  "Sympathy",
  "Celebration",
] as const;

export const CONTACT = {
  email: "hello@bloomandpetal.com",
  phone: "+1 (212) 555-0148",
  address: "18 Garden Lane, Greenwich Village, New York, NY 10014",
  hours: "Mon–Sat 8:00 AM – 7:00 PM · Sunday 9:00 AM – 4:00 PM",
};
