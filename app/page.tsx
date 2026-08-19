import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import ProductCategoriesSection from "@/components/ProductCategoriesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import CustomizationSection from "@/components/CustomizationSection";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import LocationsStrip from "@/components/LocationsStrip";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import Marquee from "@/components/Marquee";
import QualitySection from "@/components/QualitySection";
import GalleryPreview from "@/components/GalleryPreview";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <ProductCategoriesSection />
      <FeaturedProducts />
      <CustomizationSection />
      <ServicesSection />
      <IndustriesSection />
      <LocationsStrip />
      <WhyChooseUs />
      <ProcessSection />
      <Marquee />
      <QualitySection />
      <GalleryPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}
