// Spaces are built from code points so the source stays pure ASCII and the
// exact characters are unambiguous:
//   THIN_SPACE -> U+202F NARROW NO-BREAK SPACE (looks like a thin space, never wraps)
//   NBSP       -> U+00A0 NO-BREAK SPACE (between the number and the currency symbol)
const THIN_SPACE = String.fromCharCode(0x202f);
const NBSP = String.fromCharCode(0x00a0);

/** Group thousands with a thin space: 1200 -> "1 200", 20950 -> "20 950". */
export function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, THIN_SPACE);
}

/** Format a price as "{number}{nbsp}{currency}", e.g. (1200, "hryvnia") -> "1 200 hryvnia". */
export function formatPrice(value: number, currency: string): string {
  return formatNumber(value) + NBSP + currency;
}
