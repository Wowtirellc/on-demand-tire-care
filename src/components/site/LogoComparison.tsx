import { useEffect, useState } from "react";
import originalLogo from "@/assets/logo-preview/wheels-on-wheels-logo-original.png.asset.json";
import refinedLogo from "@/assets/logo-preview/wow-tire-logo-vertical-refined.png.asset.json";

// The proposed WOW Tire logo is for stakeholder review only: it renders on
// Lovable preview hosts and local development, never on the live domain.
const PREVIEW_HOST_SUFFIXES = [".lovable.app", ".lovable.dev"];

export const isPreviewHost = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  PREVIEW_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix));

const LogoComparison = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isPreviewHost(window.location.hostname));
  }, []);

  if (!visible) return null;

  return (
    <section id="logo-preview" aria-labelledby="logo-preview-heading" className="border-y border-border bg-muted/30 py-12 md:py-16">
      <div className="container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase text-secondary">Brand preview</p>
            <h2 id="logo-preview-heading" className="text-3xl md:text-4xl">Meet WOW Tire</h2>
            <p className="mt-3 text-muted-foreground">Same familiar mascot. A new name. Not yet approved.</p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="min-w-0 rounded-lg border border-border bg-background p-4 md:p-6">
            <figcaption className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">Current branding</span>
              <span className="text-muted-foreground">Wheels on Wheels</span>
            </figcaption>
            <div className="flex aspect-[4/5] items-center justify-center overflow-hidden p-4">
              <img src={originalLogo.url} alt="Current vertical Wheels on Wheels Mobile Tire Shop logo" width={1080} height={1080} loading="lazy" className="h-full w-full object-contain" />
            </div>
          </figure>
          <figure className="min-w-0 rounded-lg border border-secondary/50 bg-background p-4 md:p-6">
            <figcaption className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">WOW Tire</span>
              <span className="text-secondary">Proposed logo</span>
            </figcaption>
            <div className="flex aspect-[4/5] items-center justify-center overflow-hidden p-4">
              <img src={refinedLogo.url} alt="Proposed vertical WOW Tire logo with original-style gold lettering and the familiar tire mascot" width={1104} height={1472} loading="lazy" className="h-full w-full object-contain" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default LogoComparison;