import { SEASONALLY_CLOSED, SEASONAL_REOPEN_TEXT } from "./const";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOMEPAGE_TITLE =
  "The Stoned Chef | Deseronto & Napanee Chip Truck & Burgers";

export function getHomepageDescription(
  onlineOrderingEnabled: boolean,
  seasonallyClosed: boolean = SEASONALLY_CLOSED,
): string {
  if (seasonallyClosed) {
    return `Smash burgers, poutine & fish and chips at 45 Dundas St, Deseronto (Hwy 401 near Napanee). Closed for the winter season — reopening ${SEASONAL_REOPEN_TEXT}.`;
  }
  return onlineOrderingEnabled
    ? "Smash burgers, fresh-cut fries, loaded poutine & fish and chips at 45 Dundas St, Deseronto (5 mins off Hwy 401 near Napanee). Prepaid pickup 11am–7pm."
    : "Smash burgers, fresh-cut fries, loaded poutine & fish and chips at 45 Dundas St, Deseronto (5 mins off Hwy 401 near Napanee). Open daily 11am–7pm.";
}

export const MENU_PAGE_TITLE =
  "Menu & Prices | The Stoned Chef — Deseronto & Napanee";

export function getMenuPageDescription(
  onlineOrderingEnabled: boolean,
  seasonallyClosed: boolean = SEASONALLY_CLOSED,
): string {
  if (seasonallyClosed) {
    return `Full menu & prices at The Stoned Chef, Deseronto (5 mins from Napanee off Hwy 401): burgers, poutine & fish. Closed for winter — reopening ${SEASONAL_REOPEN_TEXT}.`;
  }
  return onlineOrderingEnabled
    ? "Full menu & prices at The Stoned Chef in Deseronto (5 mins from Napanee off Hwy 401): smash burgers, poutine & fish and chips. Prepaid pickup 11am–7pm."
    : "Full menu & prices at The Stoned Chef in Deseronto (5 mins from Napanee off Hwy 401): smash burgers, poutine & fish and chips. Open daily 11am–7pm.";
}

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export function buildRestaurantJsonLd(seasonallyClosed: boolean = SEASONALLY_CLOSED) {
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "FoodEstablishment"],
    "@id": "https://thestonedchef.ca/#restaurant",
    name: "The Stoned Chef",
    description: seasonallyClosed
      ? `Seasonal chip truck in Deseronto near Napanee serving smash burgers, hand-cut fries, loaded cheese curd poutines, and crispy beer-battered fish & chips. Closed for the winter season — reopening ${SEASONAL_REOPEN_TEXT}.`
      : "Deseronto & Napanee area chip truck serving smash burgers, hand-cut fries, loaded cheese curd poutines, and crispy beer-battered fish & chips.",
    url: "https://thestonedchef.ca",
    telephone: "+1-343-337-5810",
    servesCuisine: ["Burgers", "Poutine", "Fish & Chips", "Comfort Food"],
    hasMenu: "https://thestonedchef.ca/menu",
    priceRange: "$$",
    image: "https://thestonedchef.ca/og-image.jpg",
    sameAs: [
      "https://www.facebook.com/thestonedchefdeseronto",
      "https://www.instagram.com/thestonedchef_",
      "https://www.tiktok.com/@thestonedchef",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "45 Dundas Street",
      addressLocality: "Deseronto",
      addressRegion: "ON",
      postalCode: "K0K 1X0",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.1958,
      longitude: -77.0489,
    },
    hasMap: "https://www.google.com/maps?cid=7494400003244602449",
    areaServed: [
      { "@type": "City", name: "Deseronto" },
      { "@type": "AdministrativeArea", name: "Tyendinaga Mohawk Territory" },
      { "@type": "City", name: "Napanee" },
      { "@type": "AdministrativeArea", name: "Greater Napanee" },
      { "@type": "City", name: "Shannonville" },
      { "@type": "City", name: "Belleville" },
    ],
    openingHoursSpecification: seasonallyClosed
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...ALL_DAYS],
            opens: "11:00",
            closes: "19:00",
            validFrom: "2027-04-01",
            validThrough: "2027-10-31",
          },
        ]
      : [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...ALL_DAYS],
            opens: "11:00",
            closes: "19:00",
          },
        ],
    ...(seasonallyClosed
      ? {
          specialOpeningHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              opens: "00:00",
              closes: "00:00",
              validFrom: "2026-11-01",
              validThrough: "2027-03-31",
            },
          ],
        }
      : {}),
    isContainedInPlace: {
      "@type": "Place",
      name: "39–45 Dundas Street Complex",
      address: {
        "@type": "PostalAddress",
        streetAddress: "39-45 Dundas Street",
        addressLocality: "Deseronto",
        addressRegion: "ON",
        postalCode: "K0K 1X0",
        addressCountry: "CA",
      },
    },
  } as const;
}

export const RESTAURANT_JSON_LD = buildRestaurantJsonLd(SEASONALLY_CLOSED);

export function getHomepageFaqs(
  onlineOrderingEnabled: boolean,
  seasonallyClosed: boolean = SEASONALLY_CLOSED,
): FaqEntry[] {
  return [
    {
      question: "What are The Stoned Chef's hours?",
      answer: seasonallyClosed
        ? `The Stoned Chef is closed for the winter season and reopening ${SEASONAL_REOPEN_TEXT} at 45 Dundas Street in Deseronto, Ontario. During our spring-to-fall operating season, typical hours are 11:00 AM to 7:00 PM daily.`
        : "The Stoned Chef is open 7 days a week from 11:00 AM to 7:00 PM at 45 Dundas Street in Deseronto, Ontario.",
    },
    {
      question: "Where is The Stoned Chef located near Highway 401 and Napanee?",
      answer:
        "We're parked at 45 Dundas Street, Deseronto, ON K0K 1X0 — about 5 minutes south of Highway 401 Exit 570 (Hwy 49) and a quick 10-minute drive west of Napanee via County Rd 2, with free plaza parking at 39–45 Dundas Street.",
    },
    {
      question: "How do ordering and pickup work at The Stoned Chef?",
      answer: seasonallyClosed
        ? `We're currently closed for the winter season and reopening ${SEASONAL_REOPEN_TEXT}. Once the truck reopens at 45 Dundas Street in Deseronto, you can walk right up to the window during seasonal hours (typically 11:00 AM – 7:00 PM daily) — every order is cooked fresh while you wait.`
        : onlineOrderingEnabled
          ? "Order online for prepaid pickup via Square by choosing your items, selecting a 15-minute pickup window, and grabbing your food fresh at the truck window at 45 Dundas Street — or walk right up to order in person."
          : "Walk right up to the truck window at 45 Dundas Street in Deseronto between 11:00 AM and 7:00 PM — every order is cooked fresh while you wait. When online prepaid pickup is active, you can also reserve a 15-minute pickup window on our website.",
    },
    {
      question: "What are the most popular menu items at The Stoned Chef?",
      answer:
        "Local favourites include fresh smash burgers (Cheeseburger, Bacon Cheeseburger, Double Bacon Cheese, and the Mac Daddy Burger), golden hand-cut fries and loaded cheese curd poutines, Deep Fried Cheese Curds, Chicken Fingers & Fries, and crispy beer-battered 1 pc or 2 pc Fish & Chips.",
    },
  ];
}

export function getMenuPageFaqs(
  seasonallyClosed: boolean = SEASONALLY_CLOSED,
): FaqEntry[] {
  const baseFaqs: FaqEntry[] = [
    {
      question: "How far is The Stoned Chef chip truck from Napanee and Highway 401?",
      answer:
        "The Stoned Chef is located at 45 Dundas Street in Deseronto, Ontario — about 5 minutes south of Highway 401 Exit 570 (Hwy 49) and 10 minutes west of Napanee via County Rd 2 or Hwy 401, with free on-site parking.",
    },
    {
      question: "What are the most popular items on The Stoned Chef menu?",
      answer:
        "Customer favourites include fresh smash burgers (Cheeseburger, Bacon Cheeseburger, Double Bacon Cheese, and the Mac Daddy Burger), hand-cut fries and fresh cheese curd poutines, Deep Fried Cheese Curds, Chicken Fingers & Fries, crispy beer-battered 1 pc and 2 pc Fish & Chips, wraps, and kids' meals.",
    },
  ];
  if (!seasonallyClosed) return baseFaqs;
  return [
    {
      question: "Is The Stoned Chef open right now?",
      answer: `The Stoned Chef is closed for the winter season and reopening ${SEASONAL_REOPEN_TEXT} at 45 Dundas Street, Deseronto. Our full menu & prices stay published here so you can plan your spring visit (typical seasonal hours: 11:00 AM – 7:00 PM daily).`,
    },
    ...baseFaqs,
  ];
}

export const MENU_PAGE_FAQS: FaqEntry[] = getMenuPageFaqs(SEASONALLY_CLOSED);

export function buildFaqJsonLd(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHomepageFaqJsonLd(
  onlineOrderingEnabled: boolean,
  seasonallyClosed: boolean = SEASONALLY_CLOSED,
) {
  return buildFaqJsonLd(getHomepageFaqs(onlineOrderingEnabled, seasonallyClosed));
}

export function buildMenuFaqJsonLd(seasonallyClosed: boolean = SEASONALLY_CLOSED) {
  return buildFaqJsonLd(getMenuPageFaqs(seasonallyClosed));
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
