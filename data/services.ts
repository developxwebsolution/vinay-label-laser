export type ServiceItem = {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  whatItInvolves: string[];
  applications: string[];
  whyChoose: string[];
  relatedProductSlugs: string[];
  faqs: { q: string; a: string }[];
};

export const services: ServiceItem[] = [
  {
    slug: "laser-cutting",
    name: "Laser Cutting",
    shortDescription:
      "Precision laser cutting for labels, tags and custom-shaped branding components.",
    intro:
      "Laser cutting gives us clean, repeatable edges on shapes that would be difficult or impossible to die-cut by hand. We use it across fabric, card, acrylic and leather to produce custom-shaped labels, tags and branded components to your reference artwork.",
    whatItInvolves: [
      "Cutting to your die-line or reference artwork",
      "Working across fabric, card, acrylic and leather",
      "Sample approval before a production run",
      "Consistent accuracy across bulk quantities",
    ],
    applications: [
      "Custom-shaped labels and hang tags",
      "Acrylic signage and display pieces",
      "Branded packaging components",
      "Intricate logo or pattern cut-outs",
    ],
    whyChoose: [
      "Clean, precise edges on complex shapes",
      "Repeatable accuracy from the first piece to the last",
      "Works across multiple material types in one place",
    ],
    relatedProductSlugs: ["laser-cutting", "custom-shapes", "acrylic-cutting"],
    faqs: [
      {
        q: "Can you laser-cut a shape I design myself?",
        a: "Yes — share your reference artwork or die-line and we'll confirm feasibility and material before production.",
      },
      {
        q: "What materials can be laser-cut?",
        a: "Commonly fabric, card, acrylic and leather. Tell us your material and we'll confirm if it's suitable for laser cutting.",
      },
      {
        q: "Is laser cutting available for small trial batches?",
        a: "Yes, small trial batches can be produced before committing to a larger production run.",
      },
    ],
  },
  {
    slug: "laser-engraving",
    name: "Laser Engraving",
    shortDescription:
      "Detailed, permanent engraving for personalised and branded products.",
    intro:
      "Laser engraving marks fine, permanent detail directly into a material's surface. It's used for personalisation and branding on wood, acrylic, metal and leather goods, holding sharp detail that stays put through normal handling and wear.",
    whatItInvolves: [
      "Engraving depth and placement confirmed with a sample",
      "Working across wood, acrylic, metal and leather",
      "Consistent detail across a full production batch",
    ],
    applications: [
      "Personalised gifting and corporate gifting",
      "Product branding on hard-goods",
      "Signage and nameplate detailing",
    ],
    whyChoose: [
      "Permanent, fine-detail marking that doesn't fade or peel",
      "Consistent depth and placement across a batch",
    ],
    relatedProductSlugs: ["laser-engraving", "pvc-tags", "acrylic-cutting"],
    faqs: [
      {
        q: "Can logos and small text be engraved clearly?",
        a: "Yes, we confirm detail level and legibility on a sample before running the full order.",
      },
      {
        q: "Do you engrave on materials other than wood and acrylic?",
        a: "Metal and leather are also possible depending on the piece — share your material and we'll confirm.",
      },
    ],
  },
  {
    slug: "custom-label-manufacturing",
    name: "Custom Label Manufacturing",
    shortDescription:
      "Woven, printed and satin labels manufactured to your exact brand specification.",
    intro:
      "We manufacture woven, printed, satin and heat transfer labels to your brand's exact dimensions, colours and finish. Every custom order starts with a confirmed design and sample before it moves into full production.",
    whatItInvolves: [
      "Design and dimension confirmation before production",
      "Choice of woven, printed, satin or heat transfer construction",
      "Colour and thread/print matching against your brand guidelines",
      "Fold style and attachment method suited to your garment",
    ],
    applications: [
      "Collar, neck and waistband labels",
      "Care and size labels",
      "Brand identification across a full garment range",
    ],
    whyChoose: [
      "One vendor across your full label range",
      "Consistent quality from sample to bulk order",
      "Flexible for both short runs and larger volumes",
    ],
    relatedProductSlugs: ["woven-labels", "printed-labels", "satin-printed-labels"],
    faqs: [
      {
        q: "Can labels be made according to my logo?",
        a: "Yes — share your logo and any brand guidelines and we'll confirm size, colours and construction before production.",
      },
      {
        q: "What information is required for a custom label order?",
        a: "Your artwork or reference, preferred size, quantity and any specific material or colour requirements.",
      },
      {
        q: "Can I request a specific label size?",
        a: "Yes, labels are manufactured to your specified dimensions.",
      },
    ],
  },
  {
    slug: "custom-tag-manufacturing",
    name: "Custom Tag Manufacturing",
    shortDescription:
      "Hang tags, garment tags and PVC tags manufactured to your brand and material specification.",
    intro:
      "From cardboard hang tags to durable PVC branding tags, we manufacture tags to your shape, material and finish. Custom die-cut shapes, string or safety-pin attachments and print finishes are all built around your brief.",
    whatItInvolves: [
      "Shape and material confirmation before production",
      "Custom die-cut shapes on request",
      "Print finish and attachment method selection",
    ],
    applications: [
      "Retail garment and accessory hang tags",
      "Footwear and bag branding tags",
      "Price and size identification tags",
    ],
    whyChoose: [
      "Range of card stocks, PVC finishes and shapes",
      "Suited to both bulk and short-run orders",
    ],
    relatedProductSlugs: ["hang-tags", "garment-tags", "pvc-tags"],
    faqs: [
      {
        q: "Do you manufacture custom hang tags?",
        a: "Yes, in cardboard, kraft and PVC, cut to your shape and size with your choice of print finish.",
      },
      {
        q: "Can hang tags be produced in small quantities?",
        a: "Yes, we handle both short trial runs and larger bulk orders.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
