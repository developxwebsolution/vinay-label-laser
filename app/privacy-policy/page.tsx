import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl">Privacy Policy</h1>
          <div className="prose-sm text-[#262626] mt-8 space-y-5 leading-relaxed text-sm">
            <p>
              {site.name} collects the information you provide through our
              enquiry and quotation forms — such as your name, phone number,
              email and product requirement — solely to respond to your
              enquiry and process any resulting order.
            </p>
            <p>
              We do not sell or share your personal information with third
              parties for marketing purposes. Information shared via
              WhatsApp is subject to WhatsApp&rsquo;s own privacy practices.
            </p>
            <p>
              If you have questions about how your information is used, you
              can reach us at {site.email} or through the contact details on
              our Contact page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
