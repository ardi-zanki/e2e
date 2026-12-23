const MONTH = String.raw`(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?`;

const DAY = String.raw`\d{1,2}(?:st|nd|rd|th|\.)?`;

export const ISO_DATE = /\b\d{4}-\d{2}-\d{2}\b/;

export const NUMERIC_DATE = /(?<!\d\.)(?:\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b|\b\d{4}\s*[./-]\s*\d{1,2}\s*[./-]\s*\d{1,2}\b)(?!\.\d)/;

export const CJK_DATE = /\b(?:\d{4}\s*(?:年|년)\s*)?\d{1,2}\s*(?:月|월)\s*\d{1,2}\s*(?:日|일)/;

export const CLOCK_TIME = /\b\d{1,2}:\d{2}(?::\d{2})?(?=\b|[ap]\.?m\b)/i;

export const CJK_CLOCK_TIME = /\b\d{1,2}\s*(?:時|时|시)\s*\d{1,2}\s*(?:分|분)/;

export const MONTH_DAY_DATE = new RegExp(String.raw`\b${MONTH}\s+${DAY}(?:,?\s+\d{4})?\b`, 'i');

export const DAY_MONTH_DATE = new RegExp(String.raw`\b${DAY}\s+${MONTH}(?:,?\s+\d{4})?\b`, 'i');
