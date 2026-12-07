// LEOCODE facts used on the homepage. Source of every value: veon/client.json (company.contacts, socials, products_services).
// Nothing here is invented: no counts, dates, reviews or offline prices.

export interface Phone { display: string; tel: string; label: string; }
export interface Location { id: string; street: string; city: string; hours: string; phone: Phone; map: string; }

export const FUTURE_NOTE = "Розділ у розробці";

export const phones = {
  main: { display: "0 800 300 648", tel: "0800300648", label: "Загальна лінія" },
  mazepy: { display: "+380 68 738 86 08", tel: "+380687388608", label: "вул. Мазепи, 25Д" },
  naukova: { display: "+380 68 738 86 56", tel: "+380687388656", label: "вул. Наукова, 49" },
  schools: { display: "+380 68 738 89 08", tel: "+380687388908", label: "Для шкіл" },
} satisfies Record<string, Phone>;

const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const locations: Location[] = [
  {
    id: "mazepy",
    street: "вул. Мазепи, 25Д",
    city: "Львів",
    hours: "пн–сб 10:00–20:00",
    phone: phones.mazepy,
    map: mapUrl("Львів, вулиця Івана Мазепи, 25Д"),
  },
  {
    id: "naukova",
    street: "вул. Наукова, 49",
    city: "Львів",
    hours: "пн–сб 10:00–20:00",
    phone: phones.naukova,
    map: mapUrl("Львів, вулиця Наукова, 49"),
  },
];

export const socials = [
  { name: "Instagram", href: "https://instagram.com/leocode.kids" },
  { name: "Facebook", href: "https://www.facebook.com/p/LeoCodeKids-61565577578490/" },
];

export const nav = [
  { href: "#probne", label: "Пробне заняття" },
  { href: "#napriamy", label: "Напрями" },
  { href: "#onlain", label: "Онлайн" },
  { href: "#zapys", label: "Локації" },
  { href: "#podii", label: "Воркшопи й табори" },
  { href: "#shkolam", label: "Для шкіл" },
  { href: "#faq", label: "Питання" },
];

export const telHref = (p: Phone) => `tel:${p.tel}`;
