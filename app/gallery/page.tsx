import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import GalleryGrid from "@/components/GalleryGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse woven labels, printed labels, hang tags, garment tags and laser work produced by Vinay Label & Laser, Delhi.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <section className="pt-10 pb-20 md:pb-28">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Gallery"
            title="A Look at Our Production"
            description="Woven labels, printed work, tags and laser-cut pieces from our floor."
          />
          <div className="mt-14">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  );
}
