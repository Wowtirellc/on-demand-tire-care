import { usePreviewContent } from "@/lib/sitePreview";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Is this roadside assistance?",
    a: "No. We're a scheduled mobile tire service. We come to your home or workplace at a time you choose - we don't operate as a roadside emergency service.",
  },
  {
    q: "Do you handle TPMS warning lights?",
    a: "Yes. We replace failed TPMS sensors and program them to your vehicle, including the relearn procedure, so you drive away with no warning lights.",
  },
  {
    q: "Do I need to supply tires?",
    a: "We sell tires from most major and minor brands, but if your heart is set on a exotic, rare, or discontinued new tires that we can not source we will gladly install them for you!",
  },
  {
    q: "How long does service take?",
    a: "Most jobs take less than 2 hours from arrival to wrap-up. We'll give you a clear time estimate when we confirm your appointment.",
  },
  {
    q: "What areas do you cover?",
    a: "Augusta and Rockingham County, Virginia. If you're nearby, ask - we'll let you know.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We prefer cash/check but also accept all major credit and debit cards. We can take payment in person with tap to pay cards, Apple Pay, or Google Wallet, or you can pay online for even more payment methods like Cashapp (2% processing fee for all non cash payment options)",
  },
  {
    q: "Do you do oil changes and brake work?",
    a: "No we are not authorized to handle hazardous waste like oil, anti-freeze, or brake fluid. Our primary focus is providing affordable and convenient tire replacements/service",
  },
  {
    q: "Do you repair wheel rims?",
    a: "No. Most modern wheels are aluminum and can't be safely repaired. We focus on tire replacement and TPMS service.",
  },
];

const FAQ = () => {
  const preview = usePreviewContent();
  const displayedFaqs = preview ? faqs.map((faq, index) => index === 0 ? { ...faq, a: "No. We provide scheduled tire and TPMS service by appointment, not emergency roadside assistance." } : index === 3 ? { ...faq, a: "Most jobs take less than 2 hours. We'll give you a clear time estimate when we confirm your appointment." } : index === 4 ? { ...faq, q: "Who do you serve?", a: "Customers from Augusta and Rockingham County, Virginia." } : faq) : faqs;
  return (
    <section id="faq" className="py-20 md:py-28 bg-muted/30 border-y border-border">
      <div className="container max-w-4xl">
        <Reveal direction="up">
          <div className="text-center">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">FAQ</p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance">
              Common questions, answered.
            </h2>
          </div>
        </Reveal>
        <Reveal direction="up" delay={150}>
          <Accordion type="single" collapsible className="mt-12">
            {displayedFaqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left text-base sm:text-lg font-semibold hover:no-underline hover:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
};

export default FAQ;

