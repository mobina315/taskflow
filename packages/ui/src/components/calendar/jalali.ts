export interface JalaliParts {
  jy: number;
  jm: number;
  jd: number;
}

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;
export const JALALI_WEEKDAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
] as const;

const faDigits = "۰۱۲۳۴۵۶۷۸۹";
const arDigits = "٠١٢٣٤٥٦٧٨٩";
const pad = (value: number, length = 2) => String(value).padStart(length, "0");

export function toFaDigits(value: string | number) {
  return String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);
}

export function toEnDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String(faDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(arDigits.indexOf(digit)));
}

// Calendar arithmetic uses UTC midnight; only the user's notion of today is local.
const dayMs = 86_400_000;
const persian = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});

function parts(time: number): JalaliParts {
  const fields = Object.fromEntries(
    persian.formatToParts(time).map(({ type, value }) => [type, Number(value)]),
  );
  return { jy: fields.year, jm: fields.month, jd: fields.day };
}

// April 1 always falls in Farvardin. Count back to Nowruz using the same
// calendar as the forward conversion, including its leap-year boundaries.
function yearStart(jy: number) {
  const april = Date.UTC(jy + 621, 3, 1);
  return april - (parts(april).jd - 1) * dayMs;
}

const isoDay = (time: number) => new Date(time).toISOString().split("T")[0];
const midnight = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const earliest = isoDay(yearStart(1));
const latest = "9999-12-31";

export function isValidIso(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso < earliest) return false;
  const time = midnight(iso);
  return Number.isFinite(time) && isoDay(time) === iso;
}

export function isoToJalali(iso: string): JalaliParts | null {
  return isValidIso(iso) ? parts(midnight(iso)) : null;
}

export function jalaliMonthLength(jy: number, jm: number) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return (yearStart(jy + 1) - yearStart(jy)) / dayMs - 336;
}

export function jalaliToIso(jy: number, jm: number, jd: number): string | null {
  if (
    ![jy, jm, jd].every(Number.isInteger) ||
    jy < 1 ||
    jy > 9999 - 621 ||
    jm < 1 ||
    jm > 12 ||
    jd < 1 ||
    jd > jalaliMonthLength(jy, jm)
  )
    return null;
  const offset = jm <= 6 ? (jm - 1) * 31 : 186 + (jm - 7) * 30;
  const result = isoDay(yearStart(jy) + (offset + jd - 1) * dayMs);
  return result.length === 10 ? result : null;
}

export function todayIso(now = new Date()) {
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Saturday = 0, Friday = 6. */
export function jalaliWeekday(iso: string) {
  return (new Date(midnight(iso)).getUTCDay() + 1) % 7;
}

export function addDays(iso: string, days: number) {
  const time = midnight(iso) + days * dayMs;
  return isoDay(Math.min(midnight(latest), Math.max(midnight(earliest), time)));
}

export function formatJalali(iso: string, { empty = "—" } = {}) {
  const date = isoToJalali(iso);
  return date
    ? toFaDigits(`${pad(date.jy, 4)}/${pad(date.jm)}/${pad(date.jd)}`)
    : empty;
}

export function parseJalaliInput(text: string) {
  const match = /^(\d{4})([/.-]?)(\d{2})\2(\d{2})$/.exec(
    toEnDigits(text.trim()),
  );
  return match
    ? jalaliToIso(Number(match[1]), Number(match[3]), Number(match[4]))
    : null;
}

export function dateBounds(min?: string, max?: string) {
  const first = min && isValidIso(min) ? min : earliest;
  const last = max && isValidIso(max) ? max : latest;
  return {
    first,
    last,
    contains: (iso: string) => iso >= first && iso <= last,
    clamp: (iso: string) => (iso < first ? first : iso > last ? last : iso),
  };
}
