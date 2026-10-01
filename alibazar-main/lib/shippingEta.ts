/** Mock estimated delivery window (working days) */

export function estimateDeliveryLabel(locale: "fa" | "en"): string {
  const start = 3;
  const end = 5;
  if (locale === "fa") {
    return `تحویل تقریبی: ${toFa(start)}–${toFa(end)} روز کاری`;
  }
  return `Estimated delivery: ${start}–${end} business days`;
}

function toFa(n: number): string {
  const fa = "۰۱۲۳۴۵۶۷۸۹";
  return String(n).replace(/\d/g, (d) => fa[+d] ?? d);
}
