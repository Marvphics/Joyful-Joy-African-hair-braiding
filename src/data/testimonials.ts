import type { Testimonial } from "@/lib/types";

/**
 * Illustrative demo reviews for this build. They are written as realistic
 * placeholder copy so the testimonial marquee can be reviewed with content in
 * place. Replace them with real, permissioned client quotes from
 * /admin/testimonials before launch — no star ratings are shown so the site
 * never claims a fabricated score.
 */
export const testimonials: Testimonial[] = [
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000001",
    customerDisplayName: "Amara Okafor",
    testimonialText:
      "I brought a screenshot and a lot of nerves. Joy talked me through the size and length before we started, and the braids came out exactly like the photo — clean parts, light at the root, no headache. Three weeks in, they still look fresh.",
    rating: null,
    serviceName: "Small Knotless, Mid-Back",
    imageUrl: null,
    isPublished: true,
    displayOrder: 0,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000002",
    customerDisplayName: "Jasmine Whitfield",
    testimonialText:
      "I'm tender-headed, so I usually dread the first hour. She worked in small sections, kept checking in, and I genuinely didn't need a break. The finish is so neat that two coworkers asked for her details before I even got home.",
    rating: null,
    serviceName: "Small Knotless, Shoulder Length",
    imageUrl: null,
    isPublished: true,
    displayOrder: 1,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000003",
    customerDisplayName: "Nadia Pierre",
    testimonialText:
      "Booked boho knotless for my birthday and it was worth every minute. The curls sit exactly where they should, the braids feel light, and the colour match is perfect. I've already sent three friends her way.",
    rating: null,
    serviceName: "Small Boho, Mid-Back",
    imageUrl: null,
    isPublished: true,
    displayOrder: 2,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000004",
    customerDisplayName: "Imani Brooks",
    testimonialText:
      "First visit for my daughter and the whole appointment was calm. Joy kept her talking and laughing, and the braids held up through two weeks of camp without a single loose end. That alone made me book again.",
    rating: null,
    serviceName: "Kids Knotless Box Braids",
    imageUrl: null,
    isPublished: true,
    displayOrder: 3,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000005",
    customerDisplayName: "Simone Clarke",
    testimonialText:
      "The consultation made the difference. She looked at my hairline and told me what would sit comfortably instead of just doing what I asked. The Fulani came out beautiful and it's the gentlest braiding I've had.",
    rating: null,
    serviceName: "Fulani Braids, Classic",
    imageUrl: null,
    isPublished: true,
    displayOrder: 4,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000006",
    customerDisplayName: "Tiana Robinson",
    testimonialText:
      "Lemonade braids for a wedding, and they photographed beautifully. She matched the colour, finished when she said she would, and the style survived the reception and the after-party. My new regular spot.",
    rating: null,
    serviceName: "Lemonade Braids, Mid-Back",
    imageUrl: null,
    isPublished: true,
    displayOrder: 5,
  },
  {
    id: "3f1c6f2a-1b2c-4d3e-8f4a-000000000007",
    customerDisplayName: "Funmi Adeyemi",
    testimonialText:
      "I asked for a custom cornrow pattern and she sketched it first so we were on the same page. Clean lines, no bumps, and the price was exactly what I was quoted. That kind of honesty keeps me coming back.",
    rating: null,
    serviceName: "Cornrow Design, Mid-Back",
    imageUrl: null,
    isPublished: true,
    displayOrder: 6,
  },
];

export const testimonialPlaceholder = {
  eyebrow: "Client words",
  title: "The best words come from our clients.",
  body: "We are gathering reviews from recent guests — with their permission, and in their own words. Until then, the latest work is on Instagram.",
};
