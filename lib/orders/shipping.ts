export interface ShippingMethod {
  id: string;
  nameFa: string;
  nameEn: string;
  descFa: string;
  descEn: string;
  costToman: number;
  etaFa: string;
  etaEn: string;
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "post-pishtaz",
    nameFa: "پست پیشتاز",
    nameEn: "Post Pishtaz",
    descFa: "ارسال با پست جمهوری اسلامی ایران",
    descEn: "Via Islamic Republic of Iran Post",
    costToman: 85_000,
    etaFa: "۳ تا ۵ روز کاری",
    etaEn: "3–5 business days",
  },
  {
    id: "tipax",
    nameFa: "تیپاکس",
    nameEn: "Tipax",
    descFa: "ارسال سریع با تیپاکس",
    descEn: "Express delivery via Tipax",
    costToman: 145_000,
    etaFa: "۲ تا ۳ روز کاری",
    etaEn: "2–3 business days",
  },
  {
    id: "courier-tehran",
    nameFa: "پیک تهران",
    nameEn: "Tehran Courier",
    descFa: "ارسال همان روز در تهران (سفارش قبل از ۱۲)",
    descEn: "Same-day delivery in Tehran (order before 12pm)",
    costToman: 220_000,
    etaFa: "همان روز",
    etaEn: "Same day",
  },
];

export const provinces: { id: string; nameFa: string; nameEn: string }[] = [
  { id: "tehran", nameFa: "تهران", nameEn: "Tehran" },
  { id: "isfahan", nameFa: "اصفهان", nameEn: "Isfahan" },
  { id: "fars", nameFa: "فارس", nameEn: "Fars" },
  { id: "khorasan-razavi", nameFa: "خراسان رضوی", nameEn: "Razavi Khorasan" },
  { id: "khorasan-south", nameFa: "خراسان جنوبی", nameEn: "South Khorasan" },
  { id: "khorasan-north", nameFa: "خراسان شمالی", nameEn: "North Khorasan" },
  { id: "azerbaijan-east", nameFa: "آذربایجان شرقی", nameEn: "East Azerbaijan" },
  { id: "azerbaijan-west", nameFa: "آذربایجان غربی", nameEn: "West Azerbaijan" },
  { id: "kerman", nameFa: "کرمان", nameEn: "Kerman" },
  { id: "khuzestan", nameFa: "خوزستان", nameEn: "Khuzestan" },
  { id: "gilan", nameFa: "گیلان", nameEn: "Gilan" },
  { id: "mazandaran", nameFa: "مازندران", nameEn: "Mazandaran" },
  { id: "alborz", nameFa: "البرز", nameEn: "Alborz" },
  { id: "qom", nameFa: "قم", nameEn: "Qom" },
  { id: "markazi", nameFa: "مرکزی", nameEn: "Markazi" },
  { id: "yazd", nameFa: "یزد", nameEn: "Yazd" },
  { id: "hormozgan", nameFa: "هرمزگان", nameEn: "Hormozgan" },
  { id: "bushehr", nameFa: "بوشهر", nameEn: "Bushehr" },
  { id: "sistan", nameFa: "سیستان و بلوچستان", nameEn: "Sistan and Baluchestan" },
  { id: "kohgiluyeh", nameFa: "کهگیلویه و بویراحمد", nameEn: "Kohgiluyeh and Boyer-Ahmad" },
  { id: "chaharmahal", nameFa: "چهارمحال و بختیاری", nameEn: "Chaharmahal and Bakhtiari" },
  { id: "lorestan", nameFa: "لرستان", nameEn: "Lorestan" },
  { id: "kermanshah", nameFa: "کرمانشاه", nameEn: "Kermanshah" },
  { id: "ilam", nameFa: "ایلام", nameEn: "Ilam" },
  { id: "kurdistan", nameFa: "کردستان", nameEn: "Kurdistan" },
  { id: "hamadan", nameFa: "همدان", nameEn: "Hamadan" },
  { id: "zanjan", nameFa: "زنجان", nameEn: "Zanjan" },
  { id: "ardebil", nameFa: "اردبیل", nameEn: "Ardabil" },
  { id: "golestan", nameFa: "گلستان", nameEn: "Golestan" },
  { id: "semnan", nameFa: "سمنان", nameEn: "Semnan" },
  { id: "qazvin", nameFa: "قزوین", nameEn: "Qazvin" },
];
import { siteConfig } from "@/config/site";

/** Shared free-shipping check — used by banner, cart, checkout, order page */
export function qualifiesForFreeShipping(subtotalToman: number): boolean {
  return subtotalToman >= siteConfig.freeShippingThreshold;
}

export function shippingCostFor(
  methodId: string,
  subtotalToman: number
): number {
  if (qualifiesForFreeShipping(subtotalToman)) return 0;
  const method = shippingMethods.find((m) => m.id === methodId);
  return method?.costToman ?? shippingMethods[0].costToman;
}
