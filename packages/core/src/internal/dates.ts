/** Date and clock-time patterns. */

/** A month by name or abbreviation, with or without a trailing period. */
const MONTH = String.raw`(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?`;

/** A day of the month (1-31), with an optional English ordinal suffix (st, nd, rd, th) or trailing period (15.). */
const DAY = String.raw`\d{1,2}(?:st|nd|rd|th|\.)?`;

/** An ISO 8601 calendar date (`YYYY-MM-DD`). */
export const ISO_DATE = /\b\d{4}-\d{2}-\d{2}\b/;

/** A numeric date with a two- or four-digit year, in either year-first or day-first order. */
export const NUMERIC_DATE = /(?<!\d\.)(?:\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b|\b\d{4}\s*[./-]\s*\d{1,2}\s*[./-]\s*\d{1,2}\b)(?!\.\d)/;

/** A date written with Japanese, Chinese, or Korean year, month, and day marks; the year is optional. */
export const CJK_DATE = /\b(?:\d{4}\s*(?:年|년)\s*)?\d{1,2}\s*(?:月|월)\s*\d{1,2}\s*(?:日|일)/;

/** A clock time (`HH:MM` or `HH:MM:SS`), also with am or pm written against it (`5:42pm`); the match is the digits alone. */
export const CLOCK_TIME = /\b\d{1,2}:\d{2}(?::\d{2})?(?=\b|[ap]\.?m\b)/i;

/** A clock time written with Japanese, Chinese, or Korean hour and minute marks. */
export const CJK_CLOCK_TIME = /\b\d{1,2}\s*(?:時|时|시)\s*\d{1,2}\s*(?:分|분)/;

/** A month followed by day with optional year (e.g. `October 26th`, `Sep 8, 2026`). */
export const MONTH_DAY_DATE = new RegExp(String.raw`\b${MONTH}\s+${DAY}(?:,?\s+\d{4})?\b`, 'i');

/** A day followed by month with optional year (e.g. `3rd October`, `26th Oct 2026`). */
export const DAY_MONTH_DATE = new RegExp(String.raw`\b${DAY}\s+${MONTH}(?:,?\s+\d{4})?\b`, 'i');
