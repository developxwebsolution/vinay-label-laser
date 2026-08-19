export const site = {
  name: "Vinay Label & Laser",
  shortName: "Vinay",
  tagline: "Labels That Define Your Brand.",
  description:
    "Vinay Label & Laser manufactures woven labels, printed labels, garment tags, hang tags, heat transfer labels, PVC tags and custom laser solutions in Delhi, shipped pan-India.",
  url: "https://www.vinaylabellaser.com",
  established: 2019,
  yearsInBusiness: new Date().getFullYear() - 2019,
  rating: 5.0,
  ratingCount: 91,
  address: {
    line1: "Building No. A-15, Uttam Nagar",
    line2: "Anoop Nagar",
    city: "Delhi",
    pincode: "110059",
    full: "Building No. A-15, Uttam Nagar, Anoop Nagar, Delhi – 110059",
  },
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919999999999",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@vinaylabellaser.com",
  whatsappDefaultMessage:
    "Hello Vinay Label & Laser, I would like to enquire about your products.",
};

export const trustStats = [
  { value: `${site.yearsInBusiness}+`, label: "Years of Business" },
  { value: `${site.established}`, label: "Established" },
  { value: `${site.ratingCount}+`, label: "Customer Ratings" },
  { value: `${site.rating.toFixed(1)}`, label: "Rated on Justdial" },
];

export const trustIndicators = [
  "Custom Made",
  "Pan India Delivery",
  "Bulk & Small Orders",
  "Precision Finishing",
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const whyChooseUs = [
  {
    index: "01",
    title: "Precision Manufacturing",
    description:
      "Every label and tag is produced with careful attention to cut lines, registration and finish.",
  },
  {
    index: "02",
    title: "Custom Designs",
    description:
      "Dimensions, colours, shapes and artwork built around your brand guidelines, not a fixed catalogue.",
  },
  {
    index: "03",
    title: "Premium Finishing",
    description:
      "Clean edges and consistent detailing on every woven, printed and laser-cut piece.",
  },
  {
    index: "04",
    title: "Consistent Quality",
    description:
      "The same standard from the first sample to the last piece of a bulk production run.",
  },
  {
    index: "05",
    title: "Flexible Quantities",
    description:
      "Short runs for new brands and larger volumes for established manufacturers, both handled the same way.",
  },
  {
    index: "06",
    title: "Reliable Service",
    description:
      "Clear communication from enquiry to delivery, with realistic timelines you can plan around.",
  },
];

export const processSteps = [
  {
    index: "01",
    title: "Share Your Requirement",
    description:
      "Tell us the product, quantity and any reference artwork over a call, WhatsApp or the enquiry form.",
  },
  {
    index: "02",
    title: "Approve Design",
    description:
      "We confirm dimensions, material and finish with you before anything goes into production.",
  },
  {
    index: "03",
    title: "We Manufacture",
    description:
      "Your labels, tags or laser-cut pieces are produced in-house with consistent quality checks.",
  },
  {
    index: "04",
    title: "Ready for Delivery",
    description:
      "Finished production is packed and readied for dispatch to your unit or store.",
  },
];

export const homeServices = [
  {
    title: "Label Manufacturing",
    description: "Custom labels manufactured according to brand requirements.",
    slug: "custom-label-manufacturing",
  },
  {
    title: "Tag Manufacturing",
    description: "Custom garment and branding tags.",
    slug: "custom-tag-manufacturing",
  },
  {
    title: "Laser Cutting",
    description: "Precision cutting for customised shapes and applications.",
    slug: "laser-cutting",
  },
  {
    title: "Laser Engraving",
    description: "Detailed engraving for personalised branding requirements.",
    slug: "laser-engraving",
  },
  {
    title: "Custom Branding",
    description:
      "Custom solutions for brands requiring unique product identification.",
    slug: null,
  },
  {
    title: "Bulk Production",
    description: "Production support for businesses requiring larger quantities.",
    slug: null,
  },
];

export const industries = [
  "Fashion & Apparel",
  "Boutiques",
  "Garment Manufacturers",
  "Textile Brands",
  "Export Houses",
  "Accessories",
  "Footwear",
  "Packaging",
  "Lifestyle Products",
  "Corporate Branding",
];

export const marqueeWords = [
  "WOVEN LABELS",
  "GARMENT TAGS",
  "PRINTED LABELS",
  "HANG TAGS",
  "HEAT TRANSFER",
  "PVC TAGS",
  "LASER CUTTING",
  "LASER ENGRAVING",
];

export const testimonials = [
  {
    quote:
      "Their woven labels come out sharp and consistent, batch after batch — exactly what we needed for our garment line.",
    context: "Garment brand, Delhi",
  },
  {
    quote:
      "Laser cutting was precise and the turnaround was quick, even on a smaller custom order.",
    context: "Boutique label",
  },
  {
    quote:
      "Good communication throughout, and the finishing on the hang tags looked genuinely premium.",
    context: "Apparel startup",
  },
  {
    quote:
      "They handled our bulk run and a short-run sample order with the same level of care.",
    context: "Export house client",
  },
];

export const galleryCategories = [
  "All",
  "Woven Labels",
  "Printed Labels",
  "Hang Tags",
  "Laser Work",
  "Garment Tags",
  "Finished Products",
] as const;
