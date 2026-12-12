import dynamic from "next/dynamic";
import { ScrollConductorBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { LightningComparisonSection } from "@/components/LightningComparisonSection";
import { buildHomeSchemaGraph, safeJsonLd } from "@/lib/seo";

const IndustrySectorsSection = dynamic(() =>
  import("@/components/IndustrySectorsSection").then((m) => m.IndustrySectorsSection)
);
const QualityProofSection = dynamic(() =>
  import("@/components/QualityProofSection").then((m) => m.QualityProofSection)
);
const SurveyEstimatorSection = dynamic(() =>
  import("@/components/SurveyEstimatorSection").then((m) => m.SurveyEstimatorSection)
);
const WorkProcessSection = dynamic(() =>
  import("@/components/WorkProcessSection").then((m) => m.WorkProcessSection)
);
const BrandsAndGallerySection = dynamic(() =>
  import("@/components/BrandsAndGallerySection").then((m) => m.BrandsAndGallerySection)
);
const FaqSection = dynamic(() =>
  import("@/components/FaqSection").then((m) => m.FaqSection)
);
const EmergencyCtaAndFooter = dynamic(() =>
  import("@/components/EmergencyCtaAndFooter").then((m) => m.EmergencyCtaAndFooter)
);

export default function HomePage() {
  const homeSchema = buildHomeSchemaGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeSchema) }}
      />
      <ScrollConductorBar />
      <Navbar />
      <main id="konten-utama">
        <HeroSection />
        <ServicesSection />
        <IndustrySectorsSection />
        <LightningComparisonSection />
        <QualityProofSection />
        <SurveyEstimatorSection />
        <WorkProcessSection />
        <BrandsAndGallerySection />
        <FaqSection />
      </main>
      <EmergencyCtaAndFooter />
    </>
  );
}
