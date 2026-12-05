import { useEffect } from "react";
import { usePreviewContent } from "@/lib/sitePreview";
import Reveal from "@/components/site/Reveal";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import HowItWorks from "@/components/site/HowItWorks";
import Services from "@/components/site/Services";
import QuoteForm from "@/components/site/QuoteForm";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import ServiceArea from "@/components/site/ServiceArea";
import FAQ from "@/components/site/FAQ";
import Testimonials from "@/components/site/Testimonials";
import { Contact, Footer } from "@/components/site/Contact";
import StickyCTA from "@/components/site/StickyCTA";
import LogoComparison from "@/components/site/LogoComparison";

const Index = () => {
  const preview = usePreviewContent();
  useEffect(() => {
    if (!preview) return;
    const originalTitle = document.title;
    document.title = "Wheels on Wheels - Tire & TPMS Specialists";
    const updates = [
      ["meta[name='description']", "Professional tire replacement, mounting and balancing, and TPMS sensor service for customers in Augusta and Rockingham County, VA."],
      ["meta[property='og:title']", "Wheels on Wheels - Tire & TPMS Specialists"],
      ["meta[property='og:description']", "Professional tire and TPMS service with clear pricing and convenient appointments."],
      ["meta[name='twitter:title']", "Wheels on Wheels - Tire & TPMS Specialists"],
      ["meta[name='twitter:description']", "Professional tire and TPMS service with clear pricing and convenient appointments."],
    ];
    const originals = updates.map(([selector, content]) => {
      const element = document.querySelector(selector);
      const original = element?.getAttribute("content");
      if (content) element?.setAttribute("content", content);
      return { element, original };
    });
    return () => {
      document.title = originalTitle;
      originals.forEach(({ element, original }) => {
        if (original !== null && original !== undefined) element?.setAttribute("content", original);
      });
    };
  }, [preview]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": "https://www.wowtires.com/#business",
    name: "Wheels on Wheels",
    url: "https://www.wowtires.com/",
    image: "https://www.wowtires.com/og-image.jpg",
    logo: "https://www.wowtires.com/logo.png",
    description:
      preview ? "Professional tire replacement and TPMS sensor service for customers in Augusta & Rockingham County, VA." : "Scheduled mobile tire replacement and TPMS sensor service. We come to your home or workplace in Augusta & Rockingham County, VA.",
    telephone: "+1-540-458-4737",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Augusta County, Virginia" },
      { "@type": "AdministrativeArea", name: "Rockingham County, Virginia" },
    ],
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "17:00",
    }],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-540-458-4737",
      contactType: "customer service",
      availableLanguage: "English",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: preview ? "Tire services" : "Mobile tire services",
      itemListElement: [
        preview ? "Tire replacement" : "Mobile tire replacement",
        "Tire mounting and balancing",
        "TPMS sensor replacement and programming",
        "Minor tire repairs",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <Hero />
        <LogoComparison />
        <Reveal direction="up">
          <Testimonials />
        </Reveal>
        <Reveal direction="up">
          <Services />
        </Reveal>
        <Reveal direction="up">
          <HowItWorks />
        </Reveal>
        <Reveal direction="up">
          <QuoteForm />
        </Reveal>
        <Reveal direction="up">
          <WhyChooseUs />
        </Reveal>
        <Reveal direction="up">
          <ServiceArea />
        </Reveal>
        <Reveal direction="up">
          <FAQ />
        </Reveal>


        <Reveal direction="up">
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;
