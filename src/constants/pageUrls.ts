export const AUTH_PAGE_URLS = {
  SIGN_IN: "/auth/sign-in",
  SIGN_UP: "/auth/sign-up",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  ACTIVATE_ACCOUNT: "/auth/activate-account",
  SEND_ACTIVATION_EMAIL: "/auth/send-activation-email",
};

export const COMMON_PAGE_URLS = {
  HOME: "/",
  FEATURES: "/#features-section",
  HOW_IT_WORKS: "/#how-it-works-section",
  PRICING: "/#pricing-section",
  TESTIMONIALS: "/#testimonials-section",
  ABOUT: "/about",
  CONTACT: "/contact",
  PRIVACY_POLICY: "/privacy-policy",
  TERMS_OF_SERVICE: "/terms-of-service",
  FAQ: "/faq",
};

export const DASHBOARD_PAGE_URLS = {
  DASHBOARD: "/dashboard",
  PROFILE: "/dashboard/profile",
  ANALYSES: "/dashboard/analyses",
};

export const DYNAMIC_PAGE_URLS = {
  SINGLE_ANALYSIS_DETAILS: DASHBOARD_PAGE_URLS.ANALYSES + "/:analysis_uuid",
};

export const TOOL_PAGE_URLS = {
  RESUME_ANALYZER: "/tools/resume-analyzer",
};

//? For redirecting purposes
export const CUSTOM_SEARCH_PARAMS = {
  REDIRECT: "redirect",
};

export const REDIRECT_PAGE_URLS = {
  RESUME_ANALYZER: TOOL_PAGE_URLS.RESUME_ANALYZER,
};
