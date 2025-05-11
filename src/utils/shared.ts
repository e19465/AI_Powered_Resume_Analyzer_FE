import { CUSTOM_SEARCH_PARAMS } from "@/constants/pageUrls";
import { REDIRECT_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

/**
 * Formats a date string into a human-readable format (e.g. "January 1, 2024")
 * @param {string|null|undefined} dateString - The date string to format
 * @returns {string} Formatted date string, or "N/A" if input is null/undefined
 */
export const formatDateString = (
  dateString: string | null | undefined
): string => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

/**
 * Safely extracts and validates a redirect URL from search parameters.
 *
 * This function is typically used to redirect users after certain actions,
 * like login or form submission, by reading a `redirect` query parameter.
 * It ensures the provided URL is safe and whitelisted to prevent open redirect vulnerabilities.
 *
 * ### Validation Logic:
 * - The value must start with a single `/` (relative path only).
 * - It must not start with `//` (to avoid protocol-relative URLs).
 * - It must not contain `..` (to avoid directory traversal).
 * - The decoded and normalized path must exactly match one of the allowed URLs.
 *
 * @param {URLSearchParams} searchParams - The URL search parameters (e.g., `new URLSearchParams(location.search)`).
 * @returns {string | null} A safe redirect path (e.g., `/tools/resume-analyzer`), or `null` if the redirect is invalid or unsafe.
 *
 * @example
 * URL: /login?redirect=/tools/resume-analyzer
 * const redirect = getRedirectUrl(new URLSearchParams(window.location.search));
 * if (redirect) {
 *   router.push(redirect);
 * }
 */
export const getRedirectUrl = (
  searchParams: URLSearchParams
): string | null => {
  const rawRedirect = searchParams.get(CUSTOM_SEARCH_PARAMS.REDIRECT);
  if (!rawRedirect) return null;

  try {
    const decodedRedirect = decodeURIComponent(rawRedirect).trim();

    // Ensure it starts with "/" and does not contain suspicious patterns
    if (
      !decodedRedirect.startsWith("/") ||
      decodedRedirect.startsWith("//") ||
      decodedRedirect.includes("..")
    ) {
      return null;
    }

    // Normalize both the redirect and allowed URLs by removing trailing slashes
    const normalizePath = (path: string) => path.replace(/\/+$/, "");
    const normalizedRedirect = normalizePath(decodedRedirect);
    const allowedRedirects =
      Object.values(REDIRECT_PAGE_URLS).map(normalizePath);

    return allowedRedirects.includes(normalizedRedirect)
      ? normalizedRedirect
      : null;
  } catch {
    // If decodeURIComponent throws an error
    return null;
  }
};
