export type ProductCategory = {
  slug: string;
  name: string;
  group: "Labels" | "Tags" | "Laser";
  shortDescription: string;
  description: string;
  material?: string;
  customization: string[];
  applications: string[];
  whyChoose: string[];
  image: string;
  gallery: string[];
  priceNote?: string;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "woven-labels",
    name: "Woven Labels",
    group: "Labels",
    shortDescription:
      "Premium woven labels for apparel, fashion brands and garment manufacturers.",
    description:
      "Woven labels built for durability and a premium hand-feel, woven thread by thread to reproduce fine logo detail, small text and multi-colour brand marks that hold up through repeated washing.",
    material: "Damask / satin woven polyester thread",
    customization: ["Size", "Thread colour", "Weave density", "Fold style (straight, centre-fold, loop)"],
    applications: ["Collar labels", "Neck labels", "Care labels", "Waistband labels"],
    whyChoose: [
      "Fine detail reproduction for small logos and text",
      "Durable through repeated wash cycles",
      "Consistent colour matching across production runs",
    ],
    image: "/images/woven-labels.svg",
    gallery: ["/images/woven-labels.svg", "/images/woven-labels-2.svg"],
  },
  {
    slug: "printed-labels",
    name: "Printed Labels",
    group: "Labels",
    shortDescription: "Sharp, detailed printed labels for professional garment branding.",
    description:
      "Printed labels for brands that need crisp typography, gradients or photographic detail that woven construction can't reproduce — printed on fabric or synthetic tape and cut to size.",
    material: "Printed polyester / cotton tape",
    customization: ["Size", "Print finish", "Fold style", "Edge cut (straight or die-cut)"],
    applications: ["Brand labels", "Size labels", "Instruction labels", "Promotional labels"],
    whyChoose: [
      "Handles fine gradients and multi-colour artwork",
      "Fast turnaround on new designs",
      "Cost-effective for shorter production runs",
    ],
    image: "/images/printed-labels.svg",
    gallery: ["/images/printed-labels.svg"],
  },
  {
    slug: "satin-printed-labels",
    name: "Satin Printed Labels",
    group: "Labels",
    shortDescription:
      "Smooth satin labels designed for clean, comfortable and premium branding.",
    description:
      "Printed on a soft satin base for a smooth feel against the skin, satin printed labels are a common choice for inner garment labels where comfort matters as much as branding.",
    material: "Satin fabric tape",
    customization: ["Size", "Print colour", "Fold style", "Softness / finish"],
    applications: ["Inner neck labels", "Lingerie & innerwear labels", "Kidswear labels"],
    whyChoose: [
      "Soft against skin, ideal for sensitive placements",
      "Clean print finish on a premium base material",
      "Comfortable for innerwear and kidswear",
    ],
    image: "/images/satin-labels.svg",
    gallery: ["/images/satin-labels.svg"],
  },
  {
    slug: "heat-transfer-labels",
    name: "Heat Transfer Labels",
    group: "Labels",
    shortDescription: "Clean transfer labels for modern apparel applications.",
    description:
      "Heat transfer labels sit flat against the fabric with no stitched edge, giving a tag-less, minimal look that's popular for activewear and modern basics.",
    material: "Heat-applied transfer film",
    customization: ["Size", "Colour", "Placement artwork", "Matte or gloss finish"],
    applications: ["Tag-less neck labels", "Activewear branding", "Care instruction transfers"],
    whyChoose: [
      "Tag-less, irritation-free finish",
      "Clean look on stretch and technical fabrics",
      "No stitching required at application",
    ],
    image: "/images/heat-transfer-labels.svg",
    gallery: ["/images/heat-transfer-labels.svg"],
  },
  {
    slug: "sticker-labels",
    name: "Sticker Labels",
    group: "Labels",
    shortDescription: "Custom printed sticker labels for branding and packaging.",
    description:
      "Printed sticker labels for packaging, boxes and product branding, cut to your required shape and finished to hold up on retail shelves.",
    material: "Self-adhesive paper / vinyl",
    customization: ["Shape", "Size", "Finish (matte, gloss)", "Roll or sheet format"],
    applications: ["Packaging labels", "Box seals", "Product branding stickers"],
    whyChoose: [
      "Custom die-cut shapes on request",
      "Durable adhesive for retail handling",
      "Quick to reorder for repeat packaging runs",
    ],
    image: "/images/sticker-labels.svg",
    gallery: ["/images/sticker-labels.svg"],
  },
  {
    slug: "garment-labels",
    name: "Garment Labels",
    group: "Labels",
    shortDescription: "General-purpose labelling for garment identification and branding.",
    description:
      "A general garment labelling category covering the standard combination of brand, size and care labels most apparel brands need as a set.",
    material: "Woven or printed, as required",
    customization: ["Label type mix", "Size", "Fold style", "Placement"],
    applications: ["Full garment label sets", "Private label programs"],
    whyChoose: [
      "One vendor for your full label set",
      "Consistent quality across label types",
      "Simplifies reordering for repeat production",
    ],
    image: "/images/garment-labels.svg",
    gallery: ["/images/garment-labels.svg"],
  },
  {
    slug: "hang-tags",
    name: "Hang Tags",
    group: "Tags",
    shortDescription: "Custom hang tags for clothing, accessories and retail products.",
    description:
      "Hang tags are often the first physical touchpoint a customer has with your brand. We produce them in cardboard, kraft and printed stock, cut and finished to your specification.",
    material: "Cardboard / kraft / art card",
    customization: ["Shape", "Size", "Print finish", "String or safety pin attachment"],
    applications: ["Retail garment tags", "Accessory tags", "Gift tags"],
    whyChoose: [
      "Range of card stocks and finishes",
      "Custom die-cut shapes available",
      "Suited to both bulk and short-run orders",
    ],
    image: "/images/hang-tags.svg",
    gallery: ["/images/hang-tags.svg", "/images/hang-tags-round.svg"],
  },
  {
    slug: "garment-tags",
    name: "Garment Tags",
    group: "Tags",
    shortDescription: "Professional garment identification and branding tags.",
    description:
      "Garment tags carrying brand, size and pricing information, produced to sit alongside your hang tags and labels as part of a consistent retail presentation.",
    material: "Card stock / PVC, as required",
    customization: ["Size", "Information layout", "Print finish"],
    applications: ["Size and price tags", "Brand identification tags"],
    whyChoose: [
      "Matches your existing hang tag and label design",
      "Consistent print quality across the set",
    ],
    image: "/images/garment-tags.svg",
    gallery: ["/images/garment-tags.svg"],
  },
  {
    slug: "custom-tags",
    name: "Custom Tags",
    group: "Tags",
    shortDescription: "Tags built to a shape, material or format outside the standard range.",
    description:
      "For brands with a specific vision — an unusual die-cut shape, a layered material, or a non-standard attachment — custom tags are built around your brief rather than a fixed template.",
    material: "As specified",
    customization: ["Shape", "Material", "Layering", "Attachment method"],
    applications: ["Signature brand tags", "Limited edition packaging"],
    whyChoose: [
      "Built around your exact requirement",
      "Suited to small trial batches before a full run",
    ],
    image: "/images/custom-tags.svg",
    gallery: ["/images/custom-tags.svg"],
  },
  {
    slug: "pvc-tags",
    name: "PVC Tags",
    group: "Tags",
    shortDescription: "Durable PVC branding tags with distinctive finishes.",
    description:
      "PVC tags hold sharp raised or engraved detail and stand up to handling far better than paper stock, making them a common choice for durable branding on bags, footwear and accessories.",
    material: "PVC (rigid or soft)",
    customization: ["Shape", "Colour", "2D or 3D detailing", "Attachment"],
    applications: ["Footwear tags", "Bag branding", "Accessory tags"],
    whyChoose: [
      "Holds fine raised/engraved detail",
      "Durable against handling and moisture",
      "Distinctive tactile finish",
    ],
    image: "/images/pvc-tags.svg",
    gallery: ["/images/pvc-tags.svg"],
  },
  {
    slug: "branding-tags",
    name: "Branding Tags",
    group: "Tags",
    shortDescription: "General branding tags for products and packaging.",
    description:
      "A flexible tag category for brand identification across product lines that don't fit neatly into apparel hang tags — used across accessories, packaging and corporate gifting.",
    material: "As specified",
    customization: ["Shape", "Material", "Print or engrave finish"],
    applications: ["Product branding", "Corporate gifting", "Packaging identification"],
    whyChoose: [
      "Adaptable across product categories",
      "Matched to your existing brand system",
    ],
    image: "/images/branding-tags.svg",
    gallery: ["/images/branding-tags.svg"],
  },
  {
    slug: "laser-cutting",
    name: "Laser Cutting",
    group: "Laser",
    shortDescription:
      "Precision cutting for custom shapes, branding and specialised requirements.",
    description:
      "Laser cutting gives clean, repeatable edges on complex shapes that would be difficult to die-cut, used across labels, tags, acrylic pieces and branded components.",
    material: "Fabric, card, acrylic, leather (material dependent)",
    customization: ["Shape complexity", "Material", "Edge finish"],
    applications: ["Custom-shaped labels and tags", "Acrylic signage pieces", "Branded components"],
    whyChoose: [
      "Clean, precise edges on intricate shapes",
      "Repeatable accuracy across a production run",
      "Works across multiple material types",
    ],
    image: "/images/laser-cutting.svg",
    gallery: ["/images/laser-cutting.svg"],
  },
  {
    slug: "laser-engraving",
    name: "Laser Engraving",
    group: "Laser",
    shortDescription: "Detailed engraving for premium customised products.",
    description:
      "Laser engraving marks fine, permanent detail directly into a material's surface — used for personalisation and branding on wood, acrylic, metal and leather goods.",
    material: "Wood, acrylic, metal, leather (material dependent)",
    customization: ["Artwork detail level", "Depth", "Placement"],
    applications: ["Personalised gifting", "Product branding", "Signage detail"],
    whyChoose: [
      "Permanent, fine-detail marking",
      "Consistent depth and placement across a batch",
    ],
    image: "/images/laser-engraving.svg",
    gallery: ["/images/laser-engraving.svg"],
  },
  {
    slug: "custom-shapes",
    name: "Custom Shapes",
    group: "Laser",
    shortDescription: "Laser-cut shapes built to your own die-line or reference artwork.",
    description:
      "When a project calls for a shape outside any standard catalogue, we laser-cut to your die-line or reference artwork to produce it accurately and repeatably.",
    material: "As specified",
    customization: ["Shape", "Material", "Quantity"],
    applications: ["Custom labels and tags", "Display and signage pieces"],
    whyChoose: ["Built to your exact die-line", "Consistent across the full run"],
    image: "/images/custom-shapes.svg",
    gallery: ["/images/custom-shapes.svg"],
  },
  {
    slug: "acrylic-cutting",
    name: "Acrylic Cutting",
    group: "Laser",
    shortDescription: "Precision-cut acrylic pieces for signage and branded display.",
    description:
      "Laser-cut acrylic pieces with clean, polished edges, used for branded signage, display stands and decorative product components.",
    material: "Acrylic sheet",
    customization: ["Thickness", "Shape", "Edge finish", "Engraved detail"],
    applications: ["Signage", "Display stands", "Decorative branding pieces"],
    whyChoose: [
      "Polished, clean-cut edges",
      "Suited to both signage and small decorative pieces",
    ],
    image: "/images/acrylic-cutting.svg",
    gallery: ["/images/acrylic-cutting.svg"],
  },
  {
    slug: "custom-branding",
    name: "Custom Branding",
    group: "Laser",
    shortDescription: "Custom solutions for brands requiring unique product identification.",
    description:
      "A catch-all for branding work that combines label, tag and laser techniques into a single custom identification solution built for your product line.",
    material: "As specified",
    customization: ["Technique mix", "Material", "Placement"],
    applications: ["Multi-technique brand identification", "Product launches"],
    whyChoose: [
      "Combines our full production capability",
      "One point of contact for a mixed-technique order",
    ],
    image: "/images/custom-branding.svg",
    gallery: ["/images/custom-branding.svg"],
  },
];

export const megaMenu = [
  {
    heading: "Labels",
    items: productCategories.filter((p) => p.group === "Labels"),
  },
  {
    heading: "Tags",
    items: productCategories.filter((p) => p.group === "Tags"),
  },
  {
    heading: "Laser",
    items: productCategories.filter((p) => p.group === "Laser"),
  },
];

export type FeaturedProduct = {
  name: string;
  categorySlug: string;
  image: string;
  priceNote?: string;
};

export const featuredProducts: FeaturedProduct[] = [
  { name: "Woven Star Printed Label", categorySlug: "woven-labels", image: "/images/fp-woven-star.svg" },
  { name: "Woven Wave Printed Label", categorySlug: "woven-labels", image: "/images/fp-woven-wave.svg" },
  { name: "Woven Earth Printed Label", categorySlug: "woven-labels", image: "/images/fp-woven-earth.svg" },
  { name: "Woven XL Printed Label", categorySlug: "woven-labels", image: "/images/fp-woven-xl.svg" },
  { name: "Woven Fashion Collar Label", categorySlug: "woven-labels", image: "/images/fp-woven-collar.svg" },
  { name: "Custom Hang Tags", categorySlug: "hang-tags", image: "/images/fp-hang-custom.svg" },
  { name: "Cardboard Black & White Hang Tags", categorySlug: "hang-tags", image: "/images/fp-hang-bw.svg" },
  { name: "Cardboard Red Hang Tags", categorySlug: "hang-tags", image: "/images/fp-hang-red.svg" },
  { name: "Round Hang Tags", categorySlug: "hang-tags", image: "/images/fp-hang-round.svg" },
  { name: "Satin Printed Labels", categorySlug: "satin-printed-labels", image: "/images/fp-satin.svg" },
  { name: "PVC Tags", categorySlug: "pvc-tags", image: "/images/fp-pvc.svg" },
  { name: "Heat Transfer Labels", categorySlug: "heat-transfer-labels", image: "/images/fp-heat-transfer.svg" },
];

export function getCategoryBySlug(slug: string) {
  return productCategories.find((p) => p.slug === slug);
}

export function getRelated(slug: string, count = 3) {
  const current = getCategoryBySlug(slug);
  if (!current) return [];
  const sameGroup = productCategories.filter(
    (p) => p.group === current.group && p.slug !== slug
  );
  return sameGroup.slice(0, count);
}
