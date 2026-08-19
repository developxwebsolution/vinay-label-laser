import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
import { whatsappLink, telLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Vinay Label & Laser — manufactured in Anoop Nagar, Uttam Nagar, Delhi, and shipped pan-India — for woven labels, tags and laser cutting enquiries.",
  alternates: { canonical: "/contact" },
};

const mapsQuery = encodeURIComponent(`${site.name}, ${site.address.full}`);

export default function ContactPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Talk About Your Requirement"
            description="Reach out by phone, WhatsApp or the form below — we typically respond within one business day. We manufacture in Delhi and ship pan-India, so wherever you're based, we can help."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-14">
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#E7E7E7] bg-[#FFFFFF] p-7">
                <p className="eyebrow mb-2">{site.name}</p>
                <div className="flex items-start gap-3 mt-4">
                  <MapPin size={18} className="text-[#C9A86A] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#262626] leading-relaxed">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city} – {site.address.pincode}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <a
                    href={telLink()}
                    className="btn-focus inline-flex items-center justify-center gap-2 border border-[#E7E7E7] py-3 text-sm font-medium hover:border-[#111111] transition-colors"
                  >
                    <Phone size={15} /> Call
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-focus inline-flex items-center justify-center gap-2 border border-[#E7E7E7] py-3 text-sm font-medium hover:border-[#111111] transition-colors"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-focus mt-3 inline-flex items-center justify-center gap-2 w-full bg-[#111111] text-[#F8F8F6] py-3 text-sm font-medium hover:bg-[#262626] transition-colors"
                >
                  Get Directions <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="relative aspect-[4/3] border border-[#E7E7E7] overflow-hidden">
                <iframe
                  title="Vinay Label & Laser location map"
                  src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
                  className="absolute inset-0 w-full h-full grayscale"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
