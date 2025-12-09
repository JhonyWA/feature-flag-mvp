export default function toLocalTime(isoString) {
    // Get user's timezone
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Convert ISO to a localized parts array
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date(isoString));

  // Extract each piece from the formatter
  const get = (type) => parts.find((p) => p.type === type)?.value;

  const year = get("year");
  const month = get("month");
  const day = get("day");
  const hour = get("hour");
  const minute = get("minute");
  const second = get("second");

  return `${year}:${month}:${day} ${hour}:${minute}:${second}`;
}