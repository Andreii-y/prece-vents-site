export const SITE_URL = "https://prece-vents.ph";
export const SITE_NAME = "Philippine Renewable Energy Conference";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/phrec-2026-social-card.png`;

export type RouteMetadata = {
  title: string;
  description: string;
  path: string;
};

export const ROUTE_METADATA: Record<string, RouteMetadata> = {
  "/": {
    title: "4th Philippine Renewable Energy Conference & Exhibition 2026",
    description:
      "Join Philippine renewable energy leaders on October 28–29, 2026, at City of Dreams Manila for insights, partnerships, and clean energy solutions.",
    path: "/",
  },
  "/4th-edition": {
    title: "4th Edition 2026 Archive | Philippine Renewable Energy Conference",
    description:
      "Revisit the 4th Philippine Renewable Energy Conference & Exhibition 2026 at City of Dreams Manila, including its speakers, sponsors, partners and event highlights.",
    path: "/4th-edition",
  },
  "/register": {
    title: "Register for PhREC 2026 | Renewable Energy Conference",
    description:
      "Register for the 4th Philippine Renewable Energy Conference & Exhibition, October 28–29, 2026, at City of Dreams Manila.",
    path: "/register",
  },
  "/previous-sponsors": {
    title: "Previous Sponsors | Philippine Renewable Energy Conference",
    description:
      "Explore the organizations that have supported the Philippine Renewable Energy Conference and helped advance the country's clean energy future.",
    path: "/previous-sponsors",
  },
  "/events-gallery": {
    title: "Event Gallery | Philippine Renewable Energy Conference",
    description:
      "View highlights from past Philippine Renewable Energy Conference events, including speakers, delegates, exhibitions, and industry connections.",
    path: "/events-gallery",
  },
  "/pre-register-2027": {
    title: "Pre-Register for PhREC 2027 | 5th Edition",
    description:
      "Register your interest in the 5th Philippine Renewable Energy Conference and be among the first notified when 2027 registration opens.",
    path: "/pre-register-2027",
  },
};

export function getRouteMetadata(pathname: string): RouteMetadata {
  return ROUTE_METADATA[pathname] ?? ROUTE_METADATA["/"];
}

function setMeta(selector: string, attribute: string, value: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute(attribute, value);
}

export function applyRouteMetadata(metadata: RouteMetadata) {
  const canonicalUrl = new URL(metadata.path, SITE_URL).toString();

  document.title = metadata.title;
  setMeta('meta[name="description"]', "content", metadata.description);
  document
    .querySelector<HTMLLinkElement>('link[rel="canonical"]')
    ?.setAttribute("href", canonicalUrl);
  setMeta('meta[property="og:title"]', "content", metadata.title);
  setMeta('meta[property="og:description"]', "content", metadata.description);
  setMeta('meta[property="og:url"]', "content", canonicalUrl);
  setMeta('meta[name="twitter:title"]', "content", metadata.title);
  setMeta('meta[name="twitter:description"]', "content", metadata.description);
  setMeta('meta[name="twitter:url"]', "content", canonicalUrl);
}