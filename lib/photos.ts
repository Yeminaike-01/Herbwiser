/** A real photo from Unsplash, with the credit Unsplash requires us to show. */
export interface Photo {
  url: string;
  thumb: string;
  /** Average colour of the photo, used as a placeholder while it loads */
  color: string;
  alt: string;
  author: string;
  authorUrl: string;
  photoUrl: string;
}

/**
 * Search term per item, plus words the photo's description should contain.
 * We take the first result whose description matches, so a "garlic" search can't return mushrooms.
 */
export const PHOTO_QUERIES: Record<string, { q: string; match?: string[] }> = {
  hero: { q: "fresh herbs fruits market" },
  ginger: { q: "fresh ginger root", match: ["ginger"] },
  moringa: { q: "moringa leaves", match: ["moringa", "leaves", "leaf"] },
  lime: { q: "green limes fruit", match: ["lime"] },
  mint: { q: "fresh mint leaves", match: ["mint"] },
  aloe: { q: "aloe vera plant", match: ["aloe"] },
  bitterleaf: { q: "bitter leaf vegetable africa", match: ["leaf", "leaves", "vegetable"] },
  pawpaw: { q: "papaya fruit cut", match: ["papaya"] },
  garlic: { q: "garlic bulbs cloves", match: ["garlic"] },
  grapefruit: { q: "grapefruit halves", match: ["grapefruit"] },
  banana: { q: "bananas bunch", match: ["banana"] },
  zobo: { q: "red hibiscus flower", match: ["hibiscus"] },
  turmeric: { q: "turmeric root", match: ["turmeric"] },
  pineapple: { q: "pineapple fruit", match: ["pineapple"] },
  watermelon: { q: "watermelon slices", match: ["watermelon"] },
};

const UTM = "utm_source=herbwise&utm_medium=referral";
export const withUtm = (url: string) => `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
