export type CountryCode = "IN" | "US";

export const COUNTRIES = {
  IN: { code: "IN" as const, locale: "en-IN", currency: "INR" },
  US: { code: "US" as const, locale: "en-US", currency: "USD" },
} as const;

export const DEFAULT_COUNTRY: CountryCode = "IN";

/** Selected store country. Defaults to India so prices display in rupees. */
export function getCountry(): CountryCode {
  return DEFAULT_COUNTRY;
}

export function getCountryConfig(country: CountryCode = getCountry()) {
  return COUNTRIES[country];
}
