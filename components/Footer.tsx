import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { whatsappLink, telLink } from "@/lib/utils";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const productLinks = [
  { label: "Woven Labels", href: "/products/woven-labels" },
  { label: "Printed Labels", href: "/products/printed-labels" },
  { label: "Hang Tags", href: "/products/hang-tags" },
  { label: "Heat Transfer Labels", href: "/products/heat-transfer-labels" },
  { label: "PVC Tags", href: "/products/pvc-tags" },
  { label: "Laser Cutting", href: "/products/laser-cutting" },
];

const locationLinks = [
  { label: "Delhi", href: "/locations/delhi" },
  { label: "Mumbai", href: "/locations/mumbai" },
  { label: "Bangalore", href: "/locations/bangalore" },
  { label: "Chennai", href: "/locations/chennai" },
  { label: "All Locations", href: "/locations" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F8F8F6]">
      <div className="container-xl py-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-xl leading-none">VINAY</p>
          <p className="eyebrow mt-1 text-[#8a8a8a]">Label &amp; Laser</p>
          <p className="text-sm text-[#a3a3a3] mt-5 max-w-[26ch]">
            Premium labels, tags and laser solutions for brands.
          </p>
        </div>

        <FooterCol title="Quick Links" links={quickLinks} />
        <FooterCol title="Products" links={productLinks} />
        <FooterCol title="Locations" links={locationLinks} />

        <div>
          <p className="eyebrow text-[#8a8a8a] mb-4">Contact</p>
          <p className="text-sm text-[#a3a3a3] leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city} – {site.address.pincode}
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href={telLink()}
              className="btn-focus inline-flex items-center gap-2 text-sm border border-[#3a3a3a] px-4 py-2.5 hover:border-[#C9A86A] transition-colors"
            >
              <Phone size={15} /> Call
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-focus inline-flex items-center gap-2 text-sm border border-[#3a3a3a] px-4 py-2.5 hover:border-[#C9A86A] transition-colors"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#262626]">
        <div className="container-xl py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8a8a8a]">
          <p>© {new Date().getFullYear()} Vinay Label &amp; Laser. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="btn-focus hover:text-[#F8F8F6] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="btn-focus hover:text-[#F8F8F6] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow text-[#8a8a8a] mb-4">{title}</p>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="btn-focus text-sm text-[#a3a3a3] hover:text-[#F8F8F6] transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
