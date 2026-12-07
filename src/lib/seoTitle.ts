const TITLE_SUFFIX = " | Sober Helpline";

// Shorten at a word boundary (never mid-word) and mark the cut with one
// ellipsis character. Trailing separators are dropped first.
function cutAtWord(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = (lastSpace > maxLength * 0.5 ? slice.slice(0, lastSpace) : slice).replace(/[\s,:;|&\-\u2013\u2014]+$/, "");
  return `${cut}\u2026`;
}

// Titles over the limit lose the " | Sober Helpline" suffix before any words
// are cut: search results show the site name on their own, and a whole
// headline is worth more than the brand repeated.
export function fitSeoTitle(value: string, maxLength = 60): string {
  const cleaned = value.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLength) return cleaned;
  const base = cleaned.endsWith(TITLE_SUFFIX) ? cleaned.slice(0, -TITLE_SUFFIX.length).trim() : cleaned;
  return cutAtWord(base, maxLength);
}

export function fitSeoDescription(value: string, maxLength = 160): string {
  const cleaned = value.replace(/\s+/g, " ").trim();
  return cutAtWord(cleaned, maxLength);
}
