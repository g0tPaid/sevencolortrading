/**
 * Real photos of our own work. Add only pictures we took or have permission to use,
 * with no customer names, tracking numbers, or supplier details readable.
 * Files go in /public/proof.
 */
export type ProofPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const proofIntro = {
  eyebrow: "Real orders",
  title: "See the work, not just the promise",
  description:
    "Photos from our own desk in China: packed, labeled, weighed, and sent out. Message us if you want to see more.",
  whatsappMessage: "Hi Seven Color, can you send me more photos of your work in China?",
} as const;

const photos = {
  "branded-parcels": {
    src: "/proof/branded-parcels.webp",
    alt: "A hand holding four small boxes with Seven Color logo and thank-you labels",
    caption: "Packed and labeled by our team",
  },
  "master-carton": {
    src: "/proof/master-carton.webp",
    alt: "Rows of small labeled boxes packed inside one large carton",
    caption: "Small boxes, one master carton",
  },
  "carton-weighing": {
    src: "/proof/carton-weighing.webp",
    alt: "A taped carton on a digital scale reading 12.20 kilograms",
    caption: "Weighed before shipping",
  },
  "wood-framed": {
    src: "/proof/wood-framed.webp",
    alt: "A bubble-wrapped item protected by a wooden frame",
    caption: "Wood frame for fragile goods",
  },
  "mailer-boxes": {
    src: "/proof/mailer-boxes.webp",
    alt: "Flat kraft mailer boxes sealed with logo stickers",
    caption: "Mailer boxes, sealed with stickers",
  },
  "trolley-dispatch": {
    src: "/proof/trolley-dispatch.webp",
    alt: "Taped cartons stacked on a blue trolley outdoors",
    caption: "On the way out",
  },
  "labeled-boxes": {
    src: "/proof/labeled-boxes.webp",
    alt: "Small boxes with company labels laid out next to wrapped bales",
    caption: "Every box labeled",
  },
  "logo-gift-boxes": {
    src: "/proof/logo-gift-boxes.webp",
    alt: "A stack of black gift boxes, each with a red logo label",
    caption: "Gift boxes with logo labels",
  },
  "foam-boxes": {
    src: "/proof/foam-boxes.webp",
    alt: "White foam boxes sealed with orange tape and logo labels",
    caption: "Foam boxes for extra protection",
  },
  "logo-headphones": {
    src: "/proof/logo-headphones.webp",
    alt: "White headphones carrying a red logo on each ear cup",
    caption: "Headphones carrying our own logo",
  },
} satisfies Record<string, ProofPhoto>;

/** Homepage. */
export const homeProofPhotos: ProofPhoto[] = [
  photos["branded-parcels"],
  photos["master-carton"],
  photos["carton-weighing"],
  photos["wood-framed"],
  photos["mailer-boxes"],
  photos["trolley-dispatch"],
];

/** References page. */
export const allProofPhotos: ProofPhoto[] = [
  photos["branded-parcels"],
  photos["master-carton"],
  photos["carton-weighing"],
  photos["wood-framed"],
  photos["mailer-boxes"],
  photos["trolley-dispatch"],
  photos["labeled-boxes"],
  photos["logo-gift-boxes"],
  photos["foam-boxes"],
];

/** 3PL page: pack and dispatch steps only. */
export const packingPhotos: ProofPhoto[] = [
  photos["master-carton"],
  photos["carton-weighing"],
  photos["wood-framed"],
  photos["trolley-dispatch"],
];

/** Private label page: our own logo shown as the example. */
export const brandingPhotos: ProofPhoto[] = [
  photos["logo-headphones"],
  photos["logo-gift-boxes"],
  photos["mailer-boxes"],
];
