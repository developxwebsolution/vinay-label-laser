export type CityLocation = {
  slug: string;
  name: string;
  state: string;
  stateSlug: string;
  tier: "primary" | "secondary" | "national";
  indexable: boolean;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  focus: string;
  serviceAreas: string[];
  relatedProductSlugs: string[];
  faqs: { q: string; a: string }[];
};

/**
 * Vinay Label & Laser manufactures at a single facility in Uttam Nagar,
 * Delhi, and ships pan-India by courier — it does not operate branches,
 * warehouses or local offices anywhere else, and every page below says so
 * plainly rather than implying a local presence.
 *
 * City pages fall into three tiers:
 *  - "primary": the actual manufacturing location (Delhi / Uttam Nagar),
 *    where in-person sample review and pickup are genuinely possible.
 *  - "secondary": Delhi NCR towns close enough that transit time and
 *    coordination are meaningfully faster than the rest of the country.
 *  - "national": major garment, textile and export hubs elsewhere in
 *    India that we regularly ship bulk and export-bound orders to. These
 *    were chosen because they're genuine label/tag demand centres (knitwear,
 *    hosiery, textile mills, garment exporters) — not just large cities.
 */
export const cities: CityLocation[] = [
  {
    slug: "delhi",
    name: "Delhi",
    state: "Delhi",
    stateSlug: "delhi",
    tier: "primary",
    indexable: true,
    title: "Label & Tag Manufacturer in Delhi",
    description:
      "Vinay Label & Laser manufactures woven labels, garment tags, hang tags, printed labels and custom laser work at our own facility in Delhi.",
    h1: "Label Manufacturer in Delhi",
    intro: [
      "Vinay Label & Laser is based in Anoop Nagar, Uttam Nagar, Delhi, and manufactures woven labels, printed labels, garment tags, hang tags and laser-cut branding pieces from our own production floor.",
      "Delhi is our home market — most of our clients here are clothing brands, boutique owners, garment manufacturers and apparel startups, and design approvals and pickups usually happen directly at our facility.",
    ],
    focus:
      "As our manufacturing base, Delhi is the one location where in-person sample review and pickup are genuinely available — every other city we serve is by courier.",
    serviceAreas: ["Uttam Nagar", "Anoop Nagar", "West Delhi", "South Delhi", "Central Delhi"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "garment-tags", "printed-labels"],
    faqs: [
      {
        q: "Can I visit your Delhi facility to discuss my order?",
        a: "Yes — we're based in Anoop Nagar, Uttam Nagar, Delhi. It's best to call or message ahead so we can plan the visit around production.",
      },
      {
        q: "Do you work with small Delhi-based boutiques, or only large manufacturers?",
        a: "Both. We take on small trial batches for boutiques and startups as well as larger bulk runs for established manufacturers.",
      },
      {
        q: "How do I start a label or tag order in Delhi?",
        a: "Share your requirement, quantity and any reference artwork through our contact form, call or WhatsApp, and we'll take it from there.",
      },
    ],
  },
  {
    slug: "uttam-nagar",
    name: "Uttam Nagar",
    state: "Delhi",
    stateSlug: "delhi",
    tier: "primary",
    indexable: true,
    title: "Label & Laser Manufacturer in Uttam Nagar, Delhi",
    description:
      "Vinay Label & Laser is based in Anoop Nagar, Uttam Nagar — visit our facility or place a woven label, tag or laser-cutting order directly.",
    h1: "Label & Laser Workshop in Uttam Nagar",
    intro: [
      "Our production facility is located in Anoop Nagar, Uttam Nagar, where we manufacture woven labels, printed labels, hang tags, garment tags and laser-cut pieces in-house.",
      "Being based directly in Uttam Nagar means local clients can drop off reference material, review samples in person, or collect a finished order without waiting on courier timelines — the same facility then ships every other order across India.",
    ],
    focus:
      "This is our registered address and working location — every product on this site is made here, whether the order ships across Delhi or across the country.",
    serviceAreas: ["Anoop Nagar", "Uttam Nagar", "Nawada", "Nangloi", "Vikaspuri"],
    relatedProductSlugs: ["woven-labels", "laser-cutting", "hang-tags"],
    faqs: [
      {
        q: "Is Vinay Label & Laser's facility actually in Uttam Nagar?",
        a: "Yes, our production unit is located at Anoop Nagar, Uttam Nagar, Delhi – 110059.",
      },
      {
        q: "Can I collect my order in person from Uttam Nagar?",
        a: "Yes, local pickup is available — confirm timing with us once your order is ready.",
      },
    ],
  },
  {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    tier: "secondary",
    indexable: true,
    title: "Woven Labels & Garment Tags Supplier for Noida",
    description:
      "Vinay Label & Laser supplies woven labels, garment tags and custom laser work to apparel businesses and exporters based in Noida.",
    h1: "Label & Tag Supplier Serving Noida",
    intro: [
      "We supply woven labels, garment tags, hang tags and laser-cut branding pieces to apparel businesses in Noida, produced at our Delhi facility.",
      "Noida is home to a number of garment exporters and manufacturing units, and we regularly produce woven and printed labels for brands operating out of the city's industrial sectors — being this close to Delhi typically means faster sample turnaround than our other national clients.",
    ],
    focus:
      "We don't have a branch in Noida — orders are produced at our Delhi facility, but NCR proximity means faster sample rounds and same-day courier pickup.",
    serviceAreas: ["Sector 63", "Sector 58", "Sector 10", "Noida Industrial Area"],
    relatedProductSlugs: ["woven-labels", "printed-labels", "garment-tags"],
    faqs: [
      {
        q: "Do you have an office or branch in Noida?",
        a: "No — we manufacture at our Delhi facility and deliver or arrange courier to Noida-based clients, usually faster than our other national orders given the distance.",
      },
      {
        q: "Can Noida-based exporters place bulk woven label orders?",
        a: "Yes, we regularly work with garment exporters on bulk woven and printed label production.",
      },
    ],
  },
  {
    slug: "gurgaon",
    name: "Gurgaon",
    state: "Haryana",
    stateSlug: "haryana",
    tier: "secondary",
    indexable: true,
    title: "Garment Label & Tag Manufacturer Serving Gurgaon",
    description:
      "Vinay Label & Laser supplies custom garment labels, hang tags and laser-cut branding pieces to fashion and lifestyle businesses in Gurgaon.",
    h1: "Garment Label Manufacturer Serving Gurgaon",
    intro: [
      "We work with fashion labels, lifestyle brands and corporate branding teams in Gurgaon on woven labels, garment labels, hang tags and laser-cut branded pieces.",
      "A number of our Gurgaon clients use laser engraving for corporate gifting and product branding alongside their standard garment labelling.",
    ],
    focus:
      "As with Noida, we don't operate a physical branch in Gurgaon — all production happens at our Delhi facility, with NCR proximity keeping turnaround quick.",
    serviceAreas: ["Cyber City", "Sector 14", "Sohna Road", "Udyog Vihar"],
    relatedProductSlugs: ["garment-labels", "hang-tags", "laser-engraving"],
    faqs: [
      {
        q: "Do you serve corporate branding or only garment clients in Gurgaon?",
        a: "Both — we supply garment labels and tags to fashion brands, and laser engraving for corporate gifting and product branding.",
      },
      {
        q: "How are orders delivered to Gurgaon?",
        a: "Finished orders are shipped via courier, or arranged for pickup from our Delhi facility.",
      },
    ],
  },
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    tier: "secondary",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Ghaziabad",
    description:
      "Vinay Label & Laser supplies woven labels, hang tags, PVC tags and laser-cut branding pieces to garment and packaging businesses in Ghaziabad.",
    h1: "Label & Tag Manufacturer Serving Ghaziabad",
    intro: [
      "We supply labels, tags and laser-cut branding pieces to garment manufacturers and packaging businesses based in Ghaziabad, produced at our Delhi facility.",
      "Ghaziabad's manufacturing base includes a number of packaging and small-goods businesses we work with on sticker labels and PVC tags alongside standard garment labelling.",
    ],
    focus:
      "We don't operate a branch in Ghaziabad — orders are produced in Delhi, with NCR proximity keeping delivery quicker than our other national orders.",
    serviceAreas: ["Sahibabad", "Vaishali", "Kavi Nagar", "Loni"],
    relatedProductSlugs: ["hang-tags", "pvc-tags", "sticker-labels"],
    faqs: [
      {
        q: "Can Ghaziabad-based packaging businesses order sticker labels?",
        a: "Yes, sticker and packaging labels are one of our regular product categories for Ghaziabad clients.",
      },
      {
        q: "What's the process for a first-time Ghaziabad order?",
        a: "Share your product, quantity and reference artwork through our contact form or WhatsApp, and we'll confirm a sample before production.",
      },
    ],
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    stateSlug: "haryana",
    tier: "secondary",
    indexable: true,
    title: "Hang Tag & Label Manufacturer Serving Faridabad",
    description:
      "Vinay Label & Laser supplies hang tags, garment labels and laser-cut branding pieces to manufacturing businesses in Faridabad.",
    h1: "Hang Tag & Label Manufacturer Serving Faridabad",
    intro: [
      "We supply hang tags, garment labels and laser-cut components to manufacturing and export businesses in Faridabad, produced at our Delhi facility.",
      "Faridabad's established manufacturing base means a number of our clients here order in larger, recurring bulk quantities.",
    ],
    focus:
      "We don't operate a branch in Faridabad — production happens in Delhi, with NCR proximity keeping delivery quicker than our other national orders.",
    serviceAreas: ["Sector 24", "NIT Faridabad", "Ballabgarh"],
    relatedProductSlugs: ["hang-tags", "garment-labels", "laser-cutting"],
    faqs: [
      {
        q: "Can you handle recurring bulk hang tag orders for Faridabad manufacturers?",
        a: "Yes — once a specification is approved, we keep it on file so repeat bulk orders can be placed directly.",
      },
      {
        q: "Is there a minimum order quantity for Faridabad clients?",
        a: "We take on both smaller trial batches and larger recurring bulk orders — share your expected quantity when you enquire.",
      },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    tier: "national",
    indexable: true,
    title: "Woven Labels & Garment Tags Supplier for Mumbai",
    description:
      "Vinay Label & Laser ships woven labels, garment tags, hang tags and laser-cut branding pieces pan-India to fashion brands and export houses in Mumbai.",
    h1: "Label & Tag Supplier for Mumbai Fashion Brands",
    intro: [
      "Mumbai's fashion retail and export scene makes it one of our largest markets outside Delhi NCR — we regularly ship woven and printed labels, hang tags and garment tags to designer labels, retail brands and export houses based here.",
      "Orders are produced at our Delhi facility and shipped by courier; sample approval happens over photos, video calls or a physical courier sample before a full run goes ahead.",
    ],
    focus:
      "We don't have an office or warehouse in Mumbai — every order ships from our Delhi facility, with sample approval handled remotely.",
    serviceAreas: ["Andheri", "Lower Parel", "Bandra", "Dadar"],
    relatedProductSlugs: ["woven-labels", "printed-labels", "hang-tags"],
    faqs: [
      {
        q: "Do you have a Mumbai office or warehouse?",
        a: "No — every order is produced at our Delhi facility and shipped to Mumbai by courier.",
      },
      {
        q: "How do I approve a label sample without visiting Delhi?",
        a: "We send physical courier samples or share clear photos and video before a full production run — most Mumbai clients approve remotely.",
      },
    ],
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    stateSlug: "karnataka",
    tier: "national",
    indexable: true,
    title: "Garment Label Manufacturer Serving Bangalore",
    description:
      "Vinay Label & Laser ships custom woven labels, garment tags and laser-cut branding pieces pan-India to apparel brands and startups in Bangalore.",
    h1: "Label & Tag Manufacturer for Bangalore Apparel Brands",
    intro: [
      "Bangalore's apparel startups and D2C fashion brands are a growing part of our client base — most place smaller trial-batch orders first, then scale up to bulk once they've reordered a few times.",
      "We ship woven labels, garment labels and hang tags from our Delhi facility, with sample approval handled over courier or photo review.",
    ],
    focus:
      "We don't operate a branch in Bangalore — production stays centralised at our Delhi facility, and orders ship pan-India by courier.",
    serviceAreas: ["Koramangala", "Indiranagar", "Whitefield", "Peenya"],
    relatedProductSlugs: ["woven-labels", "garment-labels", "hang-tags"],
    faqs: [
      {
        q: "Can a new D2C brand in Bangalore order a small trial batch?",
        a: "Yes — we regularly produce small trial batches for new brands before they commit to a bulk reorder.",
      },
      {
        q: "How long does delivery to Bangalore typically take after production?",
        a: "Once your order is finished, it ships by courier — exact transit time depends on the courier partner and quantity, and we'll confirm this when your order is confirmed.",
      },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    tier: "national",
    indexable: true,
    title: "Woven Labels & Hang Tags Supplier for Chennai",
    description:
      "Vinay Label & Laser ships woven labels, hang tags, garment tags and laser-cut components pan-India to garment exporters and manufacturers in Chennai.",
    h1: "Label & Tag Manufacturer Serving Chennai",
    intro: [
      "Chennai's garment export industry is a regular source of bulk woven label and hang tag orders for us, often tied to specific buyer specifications that need to be matched exactly.",
      "We produce to the confirmed specification at our Delhi facility and ship pan-India, with samples couriered or shared digitally for sign-off before a full run.",
    ],
    focus:
      "We don't have a facility in Chennai — production is centralised in Delhi, and every order ships from there.",
    serviceAreas: ["Guindy", "Ambattur", "Tiruvottiyur", "Perungudi"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "garment-tags"],
    faqs: [
      {
        q: "Can you match a buyer's exact label specification for export orders?",
        a: "Yes — share the specification sheet and we'll produce a sample against it before committing to the full order.",
      },
      {
        q: "Do you supply bulk hang tags for Chennai-based exporters?",
        a: "Yes, bulk hang tag production for export houses is one of our regular Chennai order types.",
      },
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    stateSlug: "telangana",
    tier: "national",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Hyderabad",
    description:
      "Vinay Label & Laser ships woven labels, garment tags, PVC tags and laser-cut branding pieces pan-India to apparel and packaging businesses in Hyderabad.",
    h1: "Label & Tag Supplier for Hyderabad Businesses",
    intro: [
      "We work with apparel brands and packaging businesses in Hyderabad on woven and printed labels, garment tags and PVC tags, produced at our Delhi facility and shipped pan-India.",
      "A number of our Hyderabad clients also use laser engraving for product branding on non-garment items.",
    ],
    focus:
      "We don't operate a branch in Hyderabad — every order ships from our Delhi facility.",
    serviceAreas: ["Begumpet", "Secunderabad", "Gachibowli", "Kukatpally"],
    relatedProductSlugs: ["woven-labels", "pvc-tags", "laser-engraving"],
    faqs: [
      {
        q: "Do you ship PVC tags to Hyderabad in bulk?",
        a: "Yes, PVC tags are one of our regular product categories for Hyderabad clients, particularly for footwear and accessories branding.",
      },
      {
        q: "Can Hyderabad businesses use your laser engraving service?",
        a: "Yes — laser engraving orders are produced at our Delhi facility and shipped the same way as our label and tag orders.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    tier: "national",
    indexable: true,
    title: "Garment Label & Tag Supplier for Pune",
    description:
      "Vinay Label & Laser ships woven labels, garment labels, hang tags and laser-cut branding pieces pan-India to apparel manufacturers in Pune.",
    h1: "Label & Tag Manufacturer Serving Pune",
    intro: [
      "Pune's apparel manufacturing base includes a mix of established garment units and newer lifestyle brands, both of which we supply with woven labels, garment labels and hang tags from our Delhi facility.",
      "As with our other national clients, sample approval for Pune orders is handled by courier or digital review before full production begins.",
    ],
    focus:
      "We don't have a facility in Pune — production is centralised in Delhi, and every order ships from there.",
    serviceAreas: ["Hinjewadi", "Bhosari", "Pimpri-Chinchwad", "Kothrud"],
    relatedProductSlugs: ["woven-labels", "garment-labels", "hang-tags"],
    faqs: [
      {
        q: "Can established Pune garment manufacturers place recurring bulk orders?",
        a: "Yes — once a specification is approved, we hold it on file so repeat bulk orders can be placed directly.",
      },
      {
        q: "How are samples approved for Pune orders?",
        a: "We courier a physical sample or share clear photos and video for approval before the full production run.",
      },
    ],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    stateSlug: "west-bengal",
    tier: "national",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Kolkata",
    description:
      "Vinay Label & Laser ships woven labels, garment tags, hang tags and printed labels pan-India to garment traders and manufacturers in Kolkata.",
    h1: "Label & Tag Supplier for Kolkata Garment Businesses",
    intro: [
      "Kolkata's garment trading and manufacturing hubs are a regular source of hang tag and woven label orders for us, often placed by traders sourcing on behalf of smaller retail brands.",
      "We produce to your specification at our Delhi facility and ship pan-India, with sample approval handled remotely before a full run.",
    ],
    focus:
      "We don't operate a branch in Kolkata — every order ships from our Delhi facility.",
    serviceAreas: ["Metiabruz", "Burrabazar", "Park Street", "Salt Lake"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "garment-tags"],
    faqs: [
      {
        q: "Can garment traders in Kolkata place orders on behalf of retail clients?",
        a: "Yes, we regularly work with traders and intermediaries sourcing labels and tags for smaller retail brands.",
      },
      {
        q: "What's the minimum order quantity for Kolkata clients?",
        a: "We handle both small trial batches and larger bulk runs — share your expected quantity when you enquire.",
      },
    ],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    stateSlug: "gujarat",
    tier: "national",
    indexable: true,
    title: "Woven Labels & Tags Supplier for Ahmedabad",
    description:
      "Vinay Label & Laser ships woven labels, printed labels, hang tags and PVC tags pan-India to textile and apparel businesses in Ahmedabad.",
    h1: "Label & Tag Manufacturer Serving Ahmedabad",
    intro: [
      "Ahmedabad's strong textile and denim manufacturing base means we regularly produce woven labels and PVC tags suited to heavier fabric and denim applications for clients here.",
      "Orders are produced at our Delhi facility and shipped pan-India, with sample rounds handled by courier or digital review.",
    ],
    focus:
      "We don't have a facility in Ahmedabad — production is centralised in Delhi.",
    serviceAreas: ["Naroda", "Narol", "Bapunagar", "Vatva"],
    relatedProductSlugs: ["woven-labels", "pvc-tags", "printed-labels"],
    faqs: [
      {
        q: "Can you produce labels suited to denim and heavier fabric?",
        a: "Yes — woven and PVC tags are common choices for denim and heavier fabric applications, and we can advise on the best fit for your product.",
      },
      {
        q: "Do you serve Ahmedabad's textile mills as well as garment brands?",
        a: "Yes, we work with both textile mills and finished-garment brands in Ahmedabad.",
      },
    ],
  },
  {
    slug: "surat",
    name: "Surat",
    state: "Gujarat",
    stateSlug: "gujarat",
    tier: "national",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Surat",
    description:
      "Vinay Label & Laser ships woven labels, satin printed labels, hang tags and garment tags pan-India to Surat's textile and garment businesses.",
    h1: "Label & Tag Supplier for Surat Textile Businesses",
    intro: [
      "Surat's textile and sari manufacturing industry gives us a steady stream of satin label and woven label orders, often for finer fabrics that need a soft, low-irritation finish.",
      "We produce to your specification at our Delhi facility and ship pan-India, with sample approval handled remotely.",
    ],
    focus:
      "We don't operate a branch in Surat — every order ships from our Delhi facility.",
    serviceAreas: ["Ring Road", "Katargam", "Sachin", "Varachha"],
    relatedProductSlugs: ["satin-printed-labels", "woven-labels", "garment-tags"],
    faqs: [
      {
        q: "Do you produce satin labels suited to sarees and finer fabrics?",
        a: "Yes, satin printed labels are one of our most common Surat orders, chosen for their soft, low-irritation finish on delicate fabric.",
      },
      {
        q: "Can Surat textile businesses order in bulk?",
        a: "Yes, we handle bulk woven and satin label production for Surat's textile and garment manufacturers.",
      },
    ],
  },
  {
    slug: "tirupur",
    name: "Tirupur",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    tier: "national",
    indexable: true,
    title: "Woven Labels & Hang Tags Manufacturer for Tirupur",
    description:
      "Vinay Label & Laser ships woven labels, printed labels, hang tags and garment tags pan-India to Tirupur's knitwear and hosiery exporters.",
    h1: "Label & Tag Manufacturer Serving Tirupur",
    intro: [
      "As India's knitwear export hub, Tirupur is one of our most consistent sources of bulk woven label and hang tag orders, usually tied to specific buyer or export specifications.",
      "We match your confirmed specification exactly and produce at our Delhi facility, shipping pan-India once the sample is approved.",
    ],
    focus:
      "We don't have a unit in Tirupur — production is centralised at our Delhi facility, with samples couriered for approval before a full run.",
    serviceAreas: ["Tirupur Town", "Avinashi Road", "Palladam"],
    relatedProductSlugs: ["woven-labels", "hang-tags", "printed-labels"],
    faqs: [
      {
        q: "Can you match export buyer specifications for Tirupur knitwear orders?",
        a: "Yes — share the buyer's specification sheet and we'll produce a sample against it before the full production run.",
      },
      {
        q: "Do you handle large export-scale bulk orders for Tirupur exporters?",
        a: "Yes, bulk export-scale production is one of our regular Tirupur order types, with specifications held on file for repeat runs.",
      },
    ],
  },
  {
    slug: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    stateSlug: "punjab",
    tier: "national",
    indexable: true,
    title: "Label & Tag Manufacturer Serving Ludhiana",
    description:
      "Vinay Label & Laser ships woven labels, garment tags, hang tags and heat transfer labels pan-India to Ludhiana's hosiery and woollen garment manufacturers.",
    h1: "Label & Tag Supplier for Ludhiana Manufacturers",
    intro: [
      "Ludhiana's hosiery and woollen garment manufacturing base is a regular source of heat transfer label and woven label orders — heat transfer in particular suits the tag-less, irritation-free finish many hosiery brands want.",
      "We produce at our Delhi facility and ship pan-India, with samples couriered or shared digitally for approval first.",
    ],
    focus:
      "We don't operate a branch in Ludhiana — every order ships from our Delhi facility.",
    serviceAreas: ["Industrial Area A", "Focal Point", "Gill Road"],
    relatedProductSlugs: ["heat-transfer-labels", "woven-labels", "garment-tags"],
    faqs: [
      {
        q: "Are heat transfer labels a good fit for hosiery and woollens?",
        a: "Yes — the tag-less, flat finish is a common choice for hosiery and knitwear where a stitched label edge can feel scratchy.",
      },
      {
        q: "Can Ludhiana manufacturers order bulk woven labels alongside heat transfer labels?",
        a: "Yes, many of our Ludhiana clients order both together as part of a single label programme.",
      },
    ],
  },
];

export function getCityBySlug(slug: string) {
  return cities.find((c) => c.slug === slug);
}

export const indexableCities = cities.filter((c) => c.indexable);
