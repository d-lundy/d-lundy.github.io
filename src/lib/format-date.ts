/*
 * Frontmatter dates are date-only, so they parse as UTC midnight. Formatting in
 * UTC keeps them on the authored day instead of shifting a day back west of it.
 */

const shortFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

const longFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

export const formatShort = (date: Date): string => shortFormat.format(date);
export const formatLong = (date: Date): string => longFormat.format(date);
