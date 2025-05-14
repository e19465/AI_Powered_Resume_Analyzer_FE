export const LOCAL_STORAGE_KEYS = {
  SELECTED_THEME: "selected-theme",
  PROMO_BANNER_CLOSED: "promo-banner-closed",
  IS_LOGGED_IN: "is-logged-in",
};

export const SESSION_STORAGE_KEYS = {
  REDIRECT_KEY: "redirect",
};

export const COOKIE_KEYS = {
  ACCESS_TOKEN: "access",
  REFRESH_TOKEN: "refresh",
  TOKEN: "token",
  STATE: "state",
};

export const AppSettings = {
  DEFAULT_THEME: "dark",
  ENABLE_SEASONAL_THEMES: true,
};

// Define themes for specific dates (MM-DD)
export const SPECIAL_DATES_THEMES: Record<string, string> = {
  "01-01": "pastel", // New Year's Day – light and fresh start
  "02-14": "valentine", // Valentine's Day
  "03-17": "emerald", // St. Patrick's Day – green-themed
  "04-22": "garden", // Earth Day – nature-inspired
  "05-05": "fiesta", // Cinco de Mayo (approx.) – festive (closest: "lemonade" or "acid")
  "06-21": "sunset", // Summer Solstice – warm, vibrant tones
  "07-04": "retro", // Independence Day
  "10-31": "halloween", // Halloween
  "11-24": "autumn", // Thanksgiving (approximate)
  "12-25": "winter", // Christmas
  "12-31": "luxury", // New Year's Eve – glamorous vibe
};

export const PROMO_BANNER_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds

// Theme set from daisyui
export const THEMES = [
  "light",
  "nord",
  "dark",
  "coffee",
  "halloween",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "garden",
  "forest",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
  "cmyk",
  "autumn",
  "business",
  "acid",
  "lemonade",
  "night",
  "winter",
  "dim",
  "sunset",
];

export const SOCIAL_MEDIA_LINKS = {
  GITHUB: "https://github.com/e19465",
  LINKEDIN: "https://www.linkedin.com/in/sasindu-dilshan/",
};

export const SLOGAN = "HIRE SMARTER | APPLY BETTER";

export const MAX_FILES = 10;

export const SOCIAL_AUTH_PROVIDERS = {
  GOOGLE: "google-oauth2",
};

export const SOCIAL_AUTH_PROVIDER_NAMES = {
  GOOGLE: "google",
};

export const MIN_CREDITS = 5;

export const PLAN_NAMES = {
  FREE: "FREE",
  PRO: "PRO",
  ENTERPRISE: "ENTERPRISE",
};
