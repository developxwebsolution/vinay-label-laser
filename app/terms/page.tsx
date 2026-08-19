import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl">Terms &amp; Conditions</h1>
          <div className="prose-sm text-[#262626] mt-8 space-y-5 leading-relaxed text-sm">
            <p>
              These terms govern your use of the {site.name} website and any
              enquiry or order placed with us. By submitting an enquiry or
              quotation request, you confirm that the details provided are
              accurate to the best of your knowledge.
            </p>
            <p>
              Product pricing, minimum order quantities and lead times are
              confirmed individually per order and are subject to change
              based on material availability and specification. Custom
              orders are produced only after design and quantity are
              confirmed with you.
            </p>
            <p>
              For any questions regarding an existing or upcoming order,
              please contact us directly at {site.email} or via the phone
              number listed on our Contact page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
