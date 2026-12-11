import type { ServiceRecord } from "@/lib/types";

type ServiceInput = Omit<
  ServiceRecord,
  "priceType" | "currencyCode" | "isActive" | "displayOrder" | "featured"
> & {
  priceAmount: number;
  featured?: boolean;
};

const image = (slug: string) => `/images/styles/${slug}.jpg`;

const makeService = (
  input: ServiceInput,
  index: number,
): ServiceRecord => ({
  ...input,
  featured: input.featured ?? false,
  priceType: "fixed",
  currencyCode: "USD",
  isActive: true,
  bookingNotes:
    input.bookingNotes ||
    "Have a reference photo ready if you have one. Your stylist will confirm size, length and timing at the start of your appointment.",
  displayOrder: index,
});

export const serviceCategories = [
  "Knotless & Box Braids",
  "Boho Braids",
  "Fulani Braids",
  "Twists & Locs",
  "Cornrows & Stitch",
  "Lemonade Braids",
  "French Curls",
  "Kids & Teens",
  "Men's Styles",
  "Ponytails & Crochet",
  "Signature Braids",
] as const;

const rawServices: ServiceInput[] = [
  {
    id: "small-knotless-shoulder",
    category: "Knotless & Box Braids",
    name: "Small Knotless, Shoulder Length",
    description:
      "Fine, feed-in braids that sit lightly at the root and fall to the shoulder. Clean parts, a natural drape and no bulky knots.",
    imageUrl: image("knotless-small-shoulder"),
    priceAmount: 20000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "small-knotless-mid-back",
    category: "Knotless & Box Braids",
    name: "Small Knotless, Mid-Back",
    description:
      "Small knotless braids landing at mid-back — a versatile protective style with enough length to style up or wear loose.",
    imageUrl: image("knotless-small-mid"),
    priceAmount: 23000,
    durationMinutes: 300,
    featured: true,
    bookingNotes: "",
  },
  {
    id: "small-knotless-waist",
    category: "Knotless & Box Braids",
    name: "Small Knotless, Waist Length",
    description:
      "Waist-grazing small knotless braids with a soft, seamless root. A long, lightweight finish for an everyday statement.",
    imageUrl: image("knotless-small-waist"),
    priceAmount: 25000,
    durationMinutes: 360,
    bookingNotes: "",
  },
  {
    id: "small-knotless-butt",
    category: "Knotless & Box Braids",
    name: "Small Knotless, Butt Length",
    description:
      "Our longest small knotless finish, falling to the hip. A full, dramatic length that still feels light at the scalp.",
    imageUrl: image("knotless-small-butt"),
    priceAmount: 28000,
    durationMinutes: 420,
    bookingNotes: "",
  },
  {
    id: "smedium-knotless-mid-back",
    category: "Knotless & Box Braids",
    name: "Smedium Knotless, Mid-Back",
    description:
      "The middle ground between small and medium: knotless braids with a little more speed, plenty of coverage and a natural root.",
    imageUrl: image("knotless-smedium-mid"),
    priceAmount: 18000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "medium-knotless-mid-back",
    category: "Knotless & Box Braids",
    name: "Medium Knotless, Mid-Back",
    description:
      "Bold, medium-sized knotless braids at mid-back. A quicker appointment and an easy, confident everyday shape.",
    imageUrl: image("knotless-medium-mid"),
    priceAmount: 15000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "small-boho-shoulder",
    category: "Boho Braids",
    name: "Small Boho, Shoulder Length",
    description:
      "Small braids with loose, wavy boho pieces woven through for a soft, lived-in finish at the shoulder.",
    imageUrl: image("boho-small-shoulder"),
    priceAmount: 20000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "small-boho-mid-back",
    category: "Boho Braids",
    name: "Small Boho, Mid-Back",
    description:
      "Small boho braids with airy curls and a mid-back fall. The texture is soft, the braids are neat, the finish is effortless.",
    imageUrl: image("boho-small-mid"),
    priceAmount: 25000,
    durationMinutes: 300,
    featured: true,
    bookingNotes: "",
  },
  {
    id: "small-boho-waist",
    category: "Boho Braids",
    name: "Small Boho, Waist Length",
    description:
      "Long, small boho braids with wavy pieces through the length. A romantic, protective style with real movement.",
    imageUrl: image("boho-small-waist"),
    priceAmount: 30000,
    durationMinutes: 360,
    bookingNotes: "",
  },
  {
    id: "smedium-boho-mid-back",
    category: "Boho Braids",
    name: "Smedium Boho, Mid-Back",
    description:
      "Smedium boho braids at mid-back — a fuller braid, softer curl and a comfortable appointment length.",
    imageUrl: image("boho-smedium-mid"),
    priceAmount: 18000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "fulani-classic",
    category: "Fulani Braids",
    name: "Fulani Braids, Classic",
    description:
      "Cornrows at the crown, loose braids through the back and the signature centre part. A timeless, sculpted protective style.",
    imageUrl: image("fulani-classic"),
    priceAmount: 16000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "fulani-classic-waist",
    category: "Fulani Braids",
    name: "Fulani Braids, Waist Length",
    description:
      "The classic Fulani shape carried to the waist, with neat cornrows at the crown and flowing braids behind.",
    imageUrl: image("fulani-classic-waist"),
    priceAmount: 18000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "fulani-boho-mid-back",
    category: "Fulani Braids",
    name: "Fulani Boho, Mid-Back",
    description:
      "Fulani cornrows meet soft boho curls in this mid-back style — structured at the crown, relaxed through the length.",
    imageUrl: image("fulani-boho-mid"),
    priceAmount: 20000,
    durationMinutes: 240,
    featured: true,
    bookingNotes: "",
  },
  {
    id: "fulani-boho-waist",
    category: "Fulani Braids",
    name: "Fulani Boho, Waist Length",
    description:
      "Fulani boho braids with a waist-length fall, delicate curls and a clean, patterned crown.",
    imageUrl: image("fulani-boho-waist"),
    priceAmount: 25000,
    durationMinutes: 300,
    bookingNotes: "",
  },
  {
    id: "small-twists-mid-back",
    category: "Twists & Locs",
    name: "Small Twists, Mid-Back",
    description:
      "Small two-strand twists with a neat, consistent shape at mid-back. A low-manipulation protective style with a soft finish.",
    imageUrl: image("twist-small-mid"),
    priceAmount: 22000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "smedium-twists-mid-back",
    category: "Twists & Locs",
    name: "Smedium Twists, Mid-Back",
    description:
      "Smedium twists at mid-back: more definition than a large twist, more speed than a small one.",
    imageUrl: image("twist-smedium-mid"),
    priceAmount: 18000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "passion-twists",
    category: "Twists & Locs",
    name: "Passion Twists",
    description:
      "Springy, water-wave twists with a light, bohemian texture. A soft protective style that holds its shape.",
    imageUrl: image("passion-twist"),
    priceAmount: 20000,
    durationMinutes: 180,
    featured: true,
    bookingNotes: "",
  },
  {
    id: "butterfly-locs-smedium",
    category: "Twists & Locs",
    name: "Butterfly Locs, Smedium",
    description:
      "Textured butterfly locs with a full, distressed finish and effortless movement at a smedium size.",
    imageUrl: image("butterfly-smedium"),
    priceAmount: 20000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "butterfly-locs-medium",
    category: "Twists & Locs",
    name: "Butterfly Locs, Medium",
    description:
      "Medium butterfly locs with a bold, airy texture and a quicker appointment window.",
    imageUrl: image("butterfly-medium"),
    priceAmount: 18000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "island-twist-small",
    category: "Twists & Locs",
    name: "Island Twists, Mid-Back",
    description:
      "Soft island twists with a natural, beachy texture and a light mid-back fall.",
    imageUrl: image("island-twist-small"),
    priceAmount: 25000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "cornrow-design-shoulder",
    category: "Cornrows & Stitch",
    name: "Cornrow Design, Shoulder Length",
    description:
      "Clean, custom cornrow patterns worked to the shoulder. Simple geometry or a more detailed design — your choice.",
    imageUrl: image("cornrow-design-shoulder"),
    priceAmount: 16000,
    durationMinutes: 120,
    bookingNotes: "",
  },
  {
    id: "cornrow-design-mid-back",
    category: "Cornrows & Stitch",
    name: "Cornrow Design, Mid-Back",
    description:
      "A custom cornrow design with a mid-back fall. Neat parts, a sculpted finish and a style that stays put.",
    imageUrl: image("cornrow-design-mid"),
    priceAmount: 16000,
    durationMinutes: 150,
    bookingNotes: "",
  },
  {
    id: "stitch-braids",
    category: "Cornrows & Stitch",
    name: "Stitch Braids",
    description:
      "Precision stitch cornrows with crisp, close lines. A sharp, low-maintenance look with real presence.",
    imageUrl: image("stitch"),
    priceAmount: 18000,
    durationMinutes: 150,
    bookingNotes: "",
  },
  {
    id: "stitch-ponytail",
    category: "Cornrows & Stitch",
    name: "Stitch Ponytail",
    description:
      "Sleek stitch cornrows feeding into a polished ponytail. A clean, occasion-ready finish.",
    imageUrl: image("stitch-ponytail"),
    priceAmount: 18000,
    durationMinutes: 120,
    bookingNotes: "",
  },
  {
    id: "lemonade-mid-back",
    category: "Lemonade Braids",
    name: "Lemonade Braids, Mid-Back",
    description:
      "Side-swept cornrows with a mid-back fall, inspired by the shape that never really left. Neat, flattering and protective.",
    imageUrl: image("lemonade-mid"),
    priceAmount: 20000,
    durationMinutes: 180,
    featured: true,
    bookingNotes: "",
  },
  {
    id: "lemonade-waist",
    category: "Lemonade Braids",
    name: "Lemonade Braids, Waist Length",
    description:
      "The lemonade silhouette carried to the waist: sweeping cornrows, a soft side part and a long, elegant fall.",
    imageUrl: image("lemonade-waist"),
    priceAmount: 25000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "french-curls-smedium",
    category: "French Curls",
    name: "French Curls, Smedium",
    description:
      "Smedium braids finished with glossy French curls. A polished, romantic protective style with plenty of body.",
    imageUrl: image("french-curls-smedium"),
    priceAmount: 20000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "french-curls-medium",
    category: "French Curls",
    name: "French Curls, Medium",
    description:
      "Medium braids with soft French curls through the length — a full, elegant finish at a comfortable size.",
    imageUrl: image("french-curls-medium"),
    priceAmount: 18000,
    durationMinutes: 150,
    bookingNotes: "",
  },
  {
    id: "kids-cornrow-design",
    category: "Kids & Teens",
    name: "Kids Cornrow Design",
    description:
      "Gentle, age-appropriate cornrow designs for little ones. Clean parts and a comfortable finish, with plenty of patience.",
    imageUrl: image("kids-cornrow"),
    priceAmount: 13000,
    durationMinutes: 120,
    bookingNotes:
      "Please book under the child's name and add their age in the notes. A parent or guardian should stay for the appointment.",
  },
  {
    id: "kids-knotless",
    category: "Kids & Teens",
    name: "Kids Knotless Box Braids",
    description:
      "Light knotless braids sized for younger clients. Protective, comfortable and easy for them to manage.",
    imageUrl: image("kids-knotless"),
    priceAmount: 16000,
    durationMinutes: 180,
    bookingNotes:
      "Please book under the child's name and add their age in the notes. A parent or guardian should stay for the appointment.",
  },
  {
    id: "kids-large-knotless",
    category: "Kids & Teens",
    name: "Kids Large Knotless or Box Braids",
    description:
      "A larger, quicker braid for kids who want length without a long appointment. Neat, light and easy to tie back.",
    imageUrl: image("kids-large-knotless"),
    priceAmount: 13000,
    durationMinutes: 150,
    bookingNotes:
      "Please book under the child's name and add their age in the notes. A parent or guardian should stay for the appointment.",
  },
  {
    id: "kids-boho-knotless",
    category: "Kids & Teens",
    name: "Kids Boho Knotless",
    description:
      "Soft boho knotless braids for younger clients, with gentle curls and a comfortable, light root.",
    imageUrl: image("kids-boho-knotless"),
    priceAmount: 18000,
    durationMinutes: 210,
    bookingNotes:
      "Please book under the child's name and add their age in the notes. A parent or guardian should stay for the appointment.",
  },
  {
    id: "mens-stitch-cornrows",
    category: "Men's Styles",
    name: "Men's Stitch Cornrows",
    description:
      "Crisp stitch cornrows with clean lines, shaped to suit your hair and preferred direction.",
    imageUrl: image("mens-stitch-cornrow"),
    priceAmount: 10000,
    durationMinutes: 90,
    bookingNotes: "",
  },
  {
    id: "mens-knotless",
    category: "Men's Styles",
    name: "Men's Knotless, No Extensions",
    description:
      "A knotless braid using your own hair only. Neat, light and easy to maintain.",
    imageUrl: image("mens-knotless"),
    priceAmount: 10000,
    durationMinutes: 60,
    bookingNotes: "",
  },
  {
    id: "mens-twists-medium",
    category: "Men's Styles",
    name: "Men's Twists, Medium",
    description:
      "Medium two-strand twists on natural hair, worked for a clean shape and an easy everyday finish.",
    imageUrl: image("mens-twists-medium"),
    priceAmount: 10000,
    durationMinutes: 75,
    bookingNotes: "",
  },
  {
    id: "cornrow-ponytail",
    category: "Ponytails & Crochet",
    name: "Cornrow Ponytail",
    description:
      "Cornrows shaped into a statement ponytail, with a smooth, sculpted finish and a clean hairline.",
    imageUrl: image("ponytail-cornrows"),
    priceAmount: 25000,
    durationMinutes: 120,
    bookingNotes: "",
  },
  {
    id: "crochet-style",
    category: "Ponytails & Crochet",
    name: "Crochet Style",
    description:
      "A full crochet install with a natural-looking finish and a lighter appointment time.",
    imageUrl: image("crochet"),
    priceAmount: 13000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "alecia-keys-mid-back",
    category: "Signature Braids",
    name: "Alecia Keys Cornrows, Mid-Back",
    description:
      "A patterned cornrow style with a mid-back fall, inspired by the classic Alecia Keys silhouette.",
    imageUrl: image("alecia-mid"),
    priceAmount: 18000,
    durationMinutes: 180,
    bookingNotes: "",
  },
  {
    id: "alecia-keys-waist",
    category: "Signature Braids",
    name: "Alecia Keys Cornrows, Waist Length",
    description:
      "The Alecia Keys shape in a longer waist-length finish, with patterned cornrows and flowing braids.",
    imageUrl: image("alecia-waist"),
    priceAmount: 20000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "miracle-knotless-small",
    category: "Signature Braids",
    name: "Miracle Knotless, Small",
    description:
      "Fine miracle knotless braids with a seamless root and a full, lightweight finish. A detailed signature style.",
    imageUrl: image("miracle-knots-small"),
    priceAmount: 30000,
    durationMinutes: 360,
    bookingNotes: "",
  },
  {
    id: "triangle-knotless-smedium-mid",
    category: "Signature Braids",
    name: "Triangle Knotless, Smedium Mid-Back",
    description:
      "Knotless braids worked in a triangle-section pattern for a fuller, more sculpted shape at mid-back.",
    imageUrl: image("triangle-smedium-mid"),
    priceAmount: 20000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "triangle-knotless-smedium-waist",
    category: "Signature Braids",
    name: "Triangle Knotless, Smedium Waist",
    description:
      "Triangle knotless braids in a waist-length finish, with triangle sections creating extra volume and movement.",
    imageUrl: image("triangle-smedium-waist"),
    priceAmount: 23000,
    durationMinutes: 300,
    bookingNotes: "",
  },
  {
    id: "gypsy-boho-small-mid",
    category: "Signature Braids",
    name: "Small Gypsy Boho, Mid-Back",
    description:
      "Small gypsy boho braids with an intentionally undone texture, soft curls and a mid-back fall.",
    imageUrl: image("gypsy-small-mid"),
    priceAmount: 25000,
    durationMinutes: 240,
    bookingNotes: "",
  },
  {
    id: "gypsy-boho-smedium-mid",
    category: "Signature Braids",
    name: "Smedium Gypsy Boho, Mid-Back",
    description:
      "Smedium gypsy boho braids with a fuller braid, relaxed curl and an easy, organic finish.",
    imageUrl: image("gypsy-smedium-mid"),
    priceAmount: 25000,
    durationMinutes: 300,
    bookingNotes: "",
  },
];

export const services: ServiceRecord[] = rawServices.map(makeService);

export const featuredServices = services.filter((service) => service.featured);

export const activeServices = services.filter((service) => service.isActive);

export function getServiceById(id: string) {
  return services.find((service) => service.id === id);
}

export function groupServicesByCategory(items: ServiceRecord[]) {
  return serviceCategories
    .map((category) => ({
      category,
      services: items.filter((service) => service.category === category),
    }))
    .filter((group) => group.services.length > 0);
}
