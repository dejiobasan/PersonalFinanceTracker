import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";

dayjs.extend(advancedFormat);

/** Hermes ignores `currencyDisplay: "narrowSymbol"`, so add the ₦ ourselves. */
export const formatAsMoney = (value: number | string): string => {
  const amount = Number(String(value).replace(/,/g, ""));
  return `₦${(Number.isNaN(amount) ? 0 : amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatWith = (pattern: string) => (date: string) => {
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format(pattern) : "";
};

/** "10th Dec, 2026" */
export const formatDate = formatWith("Do MMM, YYYY");
/** "10 Dec 2026, 8:00am" */
export const formatDateTime = formatWith("D MMM YYYY, h:mma");

export const handleSafeStringDisplay = (val: unknown, fallback = "- -") =>
  typeof val === "string"
    ? val.trim() || fallback
    : val != null
      ? String(val)
      : fallback;

export const getInitials = (name?: string | null): string => {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};
