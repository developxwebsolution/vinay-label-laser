export type StateArea = {
  slug: string;
  name: string;
  indexable: boolean;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  citySlugs: string[];
  relatedProductSlugs: string[];
  faqs: { q: string; a: string }[];
};

/**
 * Vinay Label & Laser manufactures only in Delhi and ships pan-India by
 * courier. Each state below is included because it maps to at least one
 * real city page with genuine demand (see data/locations.ts) — this list
 * grows alongside that one rather than being generated independently.
 */
export const states: StateArea[] = [
  {
    slug: "delhi",
    name: "Delhi",
    indexable: true,
    title: "Label & Tag Manufacturer in Delhi",
    description:
      "Explore custom labels, garment tags, hang tags and laser-cut branding solutions from Vinay Label & Laser for businesses across Delhi.",
    h1: "Label & Tag Manufacturer Serving Delhi",
    intro: [
      "Vinay Label & Laser is based and manufactures entirely within Delhi, at Anoop Nagar, Uttam Nagar. Our core client base is Delhi-based clothing brands, garment manufacturers, boutiques and apparel startups.",
      "Whether you're placing your brand's first label order or reordering an established one, Delhi clients typically deal with us directly for sample approval, pricing and pickup.",
    ],
    citySlugs: ["delhi", "uttam-nagar"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "garment-tags", "laser-cutting"],
    faqs: [
      {
        q: "Is your manufacturing based in Delhi, or outsourced elsewhere?",
        a: "All manufacturing happens at our own facility in Uttam Nagar, Delhi — nothing is outsourced.",
      },
      {
        q: "Which parts of Delhi do you serve?",
        a: "We work with clients across Delhi, with most direct visits and pickups centred around West and South Delhi given our Uttam Nagar location.",
      },
    ],
  },
  {
    slug: "haryana",
    name: "Haryana",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Haryana",
    description:
      "Vinay Label & Laser supplies garment labels, hang tags and laser-cut branding solutions to fashion and manufacturing businesses across Haryana, including Gurgaon and Faridabad.",
    h1: "Label & Tag Manufacturer Serving Haryana",
    intro: [
      "We supply woven labels, garment labels, hang tags and laser-cut branding pieces to businesses across Haryana, primarily in Gurgaon and Faridabad, from our production facility in Delhi.",
      "Gurgaon clients tend to work with us on fashion and lifestyle branding, including laser engraving for corporate gifting, while Faridabad clients are more often established manufacturers placing recurring bulk orders.",
    ],
    citySlugs: ["gurgaon", "faridabad", "ludhiana"],
    relatedProductSlugs: ["garment-labels", "hang-tags", "laser-engraving"],
    faqs: [
      {
        q: "Do you have a manufacturing unit in Haryana?",
        a: "No — all production happens at our Delhi facility, with orders delivered to Haryana by courier or scheduled pickup.",
      },
      {
        q: "Which cities in Haryana do you currently serve?",
        a: "Gurgaon and Faridabad are our main Haryana service areas.",
      },
    ],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Uttar Pradesh (NCR)",
    description:
      "Vinay Label & Laser supplies woven labels, garment tags, PVC tags and laser-cut branding solutions to businesses in the NCR region of Uttar Pradesh, including Noida and Ghaziabad.",
    h1: "Label & Tag Manufacturer Serving Uttar Pradesh",
    intro: [
      "Our Uttar Pradesh service area covers the NCR belt — primarily Noida and Ghaziabad — where we supply woven labels, garment tags, PVC tags and laser-cut branding pieces from our Delhi facility.",
      "Noida's apparel exporters and manufacturing units make up a large share of our UP client base, alongside packaging and small-goods businesses in Ghaziabad.",
    ],
    citySlugs: ["noida", "ghaziabad"],
    relatedProductSlugs: ["woven-labels", "printed-labels", "pvc-tags"],
    faqs: [
      {
        q: "Do you serve all of Uttar Pradesh, or only NCR areas?",
        a: "Our NCR service area within Uttar Pradesh — Noida and Ghaziabad — benefits from faster turnaround given proximity to our Delhi facility, though we ship pan-India including the rest of Uttar Pradesh by courier.",
      },
      {
        q: "Can Noida-based exporters place recurring bulk orders?",
        a: "Yes, once your specification is approved we keep it on file so repeat bulk orders can be placed directly.",
      },
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Maharashtra",
    description:
      "Vinay Label & Laser ships woven labels, garment tags and hang tags pan-India to fashion brands and manufacturers in Mumbai and Pune.",
    h1: "Label & Tag Manufacturer Serving Maharashtra",
    intro: [
      "We ship woven labels, garment labels, hang tags and printed labels to fashion brands, export houses and manufacturers across Maharashtra, primarily in Mumbai and Pune, from our Delhi production facility.",
      "Sample approval for Maharashtra orders is handled remotely — by courier or photo and video review — rather than in person, since we don't have a facility in the state.",
    ],
    citySlugs: ["mumbai", "pune"],
    relatedProductSlugs: ["woven-labels", "garment-labels", "hang-tags"],
    faqs: [
      {
        q: "Do you have a facility in Maharashtra?",
        a: "No — all production happens at our Delhi facility and ships to Maharashtra by courier.",
      },
      {
        q: "How is a sample approved for a Mumbai or Pune order?",
        a: "We courier a physical sample or share clear photos and video for sign-off before production begins.",
      },
    ],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Karnataka",
    description:
      "Vinay Label & Laser ships woven labels, garment labels and hang tags pan-India to apparel brands and startups in Bangalore and across Karnataka.",
    h1: "Label & Tag Manufacturer Serving Karnataka",
    intro: [
      "Bangalore's apparel startups and D2C fashion brands make up most of our Karnataka client base, typically starting with a small trial batch before scaling to bulk reorders.",
      "Orders are produced at our Delhi facility and shipped pan-India, with sample approval handled remotely.",
    ],
    citySlugs: ["bangalore"],
    relatedProductSlugs: ["woven-labels", "garment-labels", "hang-tags"],
    faqs: [
      {
        q: "Do you have a manufacturing unit in Karnataka?",
        a: "No — production is centralised at our Delhi facility, and orders ship to Karnataka by courier.",
      },
      {
        q: "Can a new Bangalore-based brand order a small trial batch first?",
        a: "Yes, small trial batches are common for new brands before they commit to a bulk reorder.",
      },
    ],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Tamil Nadu",
    description:
      "Vinay Label & Laser ships woven labels, hang tags and garment tags pan-India to garment exporters in Chennai and Tirupur's knitwear industry.",
    h1: "Label & Tag Manufacturer Serving Tamil Nadu",
    intro: [
      "Tamil Nadu is one of our largest markets outside Delhi NCR, driven mainly by Tirupur's knitwear export industry and Chennai's garment exporters, both of which place bulk orders tied to specific buyer specifications.",
      "We match confirmed specifications exactly, producing at our Delhi facility and shipping pan-India once a sample is approved.",
    ],
    citySlugs: ["chennai", "tirupur"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "printed-labels"],
    faqs: [
      {
        q: "Can you match export buyer specifications for Tamil Nadu orders?",
        a: "Yes — share the buyer's specification sheet and we'll produce a sample against it before the full production run.",
      },
      {
        q: "Do you serve both Chennai's garment exporters and Tirupur's knitwear industry?",
        a: "Yes, both are regular parts of our Tamil Nadu client base.",
      },
    ],
  },
  {
    slug: "telangana",
    name: "Telangana",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Telangana",
    description:
      "Vinay Label & Laser ships woven labels, PVC tags and laser-engraved products pan-India to apparel and packaging businesses in Hyderabad.",
    h1: "Label & Tag Manufacturer Serving Telangana",
    intro: [
      "We work with apparel and packaging businesses in Hyderabad on woven labels, PVC tags and laser engraving, produced at our Delhi facility and shipped pan-India.",
      "As with our other national clients, sample approval is handled remotely before a full production run begins.",
    ],
    citySlugs: ["hyderabad"],
    relatedProductSlugs: ["woven-labels", "pvc-tags", "laser-engraving"],
    faqs: [
      {
        q: "Do you have a facility in Telangana?",
        a: "No — production is centralised at our Delhi facility, and orders ship to Telangana by courier.",
      },
      {
        q: "Can Hyderabad businesses use your laser engraving service?",
        a: "Yes, laser engraving orders are produced and shipped the same way as our label and tag orders.",
      },
    ],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    indexable: true,
    title: "Label & Tag Manufacturer Serving West Bengal",
    description:
      "Vinay Label & Laser ships woven labels, hang tags and garment tags pan-India to garment traders and manufacturers in Kolkata.",
    h1: "Label & Tag Manufacturer Serving West Bengal",
    intro: [
      "Kolkata's garment trading and manufacturing hubs are a regular source of hang tag and woven label orders, often placed by traders sourcing on behalf of smaller retail brands.",
      "Orders are produced at our Delhi facility and shipped pan-India, with sample approval handled remotely.",
    ],
    citySlugs: ["kolkata"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "garment-tags"],
    faqs: [
      {
        q: "Do you have a facility in West Bengal?",
        a: "No — production is centralised at our Delhi facility, and orders ship to West Bengal by courier.",
      },
      {
        q: "Can traders order on behalf of smaller retail brands in Kolkata?",
        a: "Yes, we regularly work with traders and intermediaries sourcing on behalf of retail clients.",
      },
    ],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Gujarat",
    description:
      "Vinay Label & Laser ships woven labels, satin labels and PVC tags pan-India to textile and garment businesses in Ahmedabad and Surat.",
    h1: "Label & Tag Manufacturer Serving Gujarat",
    intro: [
      "Gujarat's textile industry — denim and heavier fabric manufacturing in Ahmedabad, and sari and finer-fabric production in Surat — gives us two genuinely different pockets of demand within the same state.",
      "We produce to each client's specification at our Delhi facility and ship pan-India, with sample approval handled remotely.",
    ],
    citySlugs: ["ahmedabad", "surat"],
    relatedProductSlugs: ["woven-labels", "satin-printed-labels", "pvc-tags"],
    faqs: [
      {
        q: "Do you serve both Ahmedabad's textile mills and Surat's sari industry?",
        a: "Yes — Ahmedabad orders lean towards woven and PVC tags for denim and heavier fabric, while Surat orders lean towards satin labels for finer fabric.",
      },
      {
        q: "Do you have a facility in Gujarat?",
        a: "No — production is centralised at our Delhi facility, and orders ship to Gujarat by courier.",
      },
    ],
  },
  {
    slug: "punjab",
    name: "Punjab",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Punjab",
    description:
      "Vinay Label & Laser ships heat transfer labels, woven labels and garment tags pan-India to Ludhiana's hosiery and woollen garment manufacturers.",
    h1: "Label & Tag Manufacturer Serving Punjab",
    intro: [
      "Ludhiana's hosiery and woollen garment manufacturing base drives most of our Punjab orders, particularly heat transfer labels for their tag-less, irritation-free finish.",
      "Orders are produced at our Delhi facility and shipped pan-India, with sample approval handled remotely.",
    ],
    citySlugs: ["ludhiana"],
    relatedProductSlugs: ["heat-transfer-labels", "woven-labels", "garment-tags"],
    faqs: [
      {
        q: "Do you have a facility in Punjab?",
        a: "No — production is centralised at our Delhi facility, and orders ship to Punjab by courier.",
      },
      {
        q: "Why do heat transfer labels suit Ludhiana's hosiery manufacturers?",
        a: "Their tag-less, flat finish avoids the scratchy stitched edge that a woven label can leave on knitwear and hosiery.",
      },
    ],
  },
];

export function getStateBySlug(slug: string) {
  return states.find((s) => s.slug === slug);
}

export const indexableStates = states.filter((s) => s.indexable);
