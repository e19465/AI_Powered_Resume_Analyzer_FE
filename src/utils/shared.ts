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
