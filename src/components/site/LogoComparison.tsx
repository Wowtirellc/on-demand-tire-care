import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import logoAsset from "@/assets/optimized/logo.webp.asset.json";
import currentLettering from "@/assets/optimized/wordmark.webp.asset.json";
import horizontalLogo from "@/assets/logo-preview/wow-tire-logo-horizontal.png.asset.json";
import stackedLogo from "@/assets/logo-preview/wow-tire-logo-stacked.png.asset.json";

const LogoComparison = () => {
  const [concept, setConcept] = useState("horizontal");

  return (
    <section id="logo-preview" aria-labelledby="logo-preview-heading" className="border-y border-border bg-muted/30 py-12 md:py-16">
      <div className="container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase text-secondary">Brand preview</p>
            <h2 id="logo-preview-heading" className="text-3xl md:text-4xl">Meet WOW Tire</h2>
            <p className="mt-3 text-muted-foreground">Same familiar mascot. A new name. Not yet approved.</p>
          </div>
          <Tabs value={concept} onValueChange={setConcept} aria-label="WOW Tire logo design">
            <TabsList>
              <TabsTrigger value="horizontal">Horizontal</TabsTrigger>
              <TabsTrigger value="stacked">Stacked</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="min-w-0 rounded-lg border border-border bg-background p-4 md:p-6">
            <figcaption className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">Current branding</span>
              <span className="text-muted-foreground">Wheels on Wheels</span>
            </figcaption>
            <div className="flex aspect-[3/2] items-center justify-center gap-3 overflow-hidden">
              <img src={logoAsset.url} alt="Current Wheels on Wheels tire mascot" width={512} height={440} className="max-h-[85%] w-[48%] object-contain" />
              <img src={currentLettering.url} alt="Current Wheels on Wheels Mobile Tire Shop lettering" width={640} height={312} className="max-h-[85%] w-[45%] object-contain" />
            </div>
          </figure>
          <figure className="min-w-0 rounded-lg border border-secondary/50 bg-background p-4 md:p-6">
            <figcaption className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">WOW Tire</span>
              <span className="text-secondary">Proposed logo</span>
            </figcaption>
            <div className="flex aspect-[3/2] items-center justify-center overflow-hidden">
              <img src={concept === "horizontal" ? horizontalLogo.url : stackedLogo.url} alt={`Proposed ${concept} WOW Tire logo with the familiar tire mascot`} width={1536} height={1024} className="h-full w-full object-contain" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default LogoComparison;