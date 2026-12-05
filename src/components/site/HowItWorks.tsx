import { usePreviewContent } from "@/lib/sitePreview";
import { ClipboardList, CalendarCheck, Wrench } from "lucide-react";
import RevealGroup from "@/components/site/RevealGroup";
import Reveal from "./Reveal";

const steps = [
  {
    icon: ClipboardList,
    title: "Share vehicle details",
    desc: "Tell us about your vehicle, tire size, and any TPMS needs through our quote form.",
  },
  {
    icon: CalendarCheck,
    title: "Schedule",
    desc: "We confirm pricing and pick a time that fits your day - at home or work.",
  },
  {
    icon: Wrench,
    title: "We come to you",
    desc: "Our mobile tire shop comes to you and handles everything on site.",

  },
];

const HowItWorks = () => {
  const preview = usePreviewContent();
  const displayedSteps = preview ? [steps[0], { ...steps[1], desc: "We confirm pricing and pick an appointment time that fits your day." }, { ...steps[2], title: "Expert tire care", desc: "We handle your tire and TPMS service with professional equipment and attention to detail." }] : steps;
  return (
    <section id="how" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">How it works</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance">
            {preview ? "Three simple steps to expert tire care." : "Three simple steps. Zero shop waiting rooms."}

          </h2>
        </div>

        <RevealGroup
          className="mt-14 grid gap-6 md:grid-cols-3"
          childClassName=""
          direction="up"
          staggerDelay={150}
        >
          {displayedSteps.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="font-display text-5xl text-secondary/30">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};

export default HowItWorks;
