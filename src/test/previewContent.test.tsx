import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Hero from "@/components/site/Hero";
import HowItWorks from "@/components/site/HowItWorks";
import Services from "@/components/site/Services";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import ServiceArea from "@/components/site/ServiceArea";
import FAQ from "@/components/site/FAQ";
import Testimonials from "@/components/site/Testimonials";
import LogoComparison from "@/components/site/LogoComparison";
import { Contact } from "@/components/site/Contact";

const { previewMode } = vi.hoisted(() => ({ previewMode: { value: true } }));

vi.mock("@/lib/sitePreview", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/sitePreview")>();
  return { ...actual, usePreviewContent: () => previewMode.value };
});

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);

describe("stakeholder preview content", () => {
  beforeEach(() => {
    previewMode.value = true;
  });

  it("removes mobile-service claims from the preview advertising", () => {
    const { container } = render(
      <>
        <Hero />
        <HowItWorks />
        <Services />
        <WhyChooseUs />
        <ServiceArea />
        <FAQ />
        <Contact />
        <LogoComparison />
      </>,
    );

    const content = container.textContent ?? "";
    expect(content).not.toMatch(/mobile tire|come to you|home or work|driveway|jobsite|from arrival/i);
    expect(screen.getByRole("heading", { name: "Tire & TPMS Specialists." })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "How long does service take?" }));
    expect(screen.getByText("Most jobs take less than 2 hours. We'll give you a clear time estimate when we confirm your appointment.")).toBeInTheDocument();
    expect(container.querySelector("img[alt*='Mobile']")).toBeNull();
  });

  it("omits the two reviews that describe at-home service", () => {
    const { container } = render(<Testimonials />);
    const content = container.textContent ?? "";

    expect(content).not.toContain("at my residence");
    expect(content).not.toContain("yard work");
    expect(content).toMatch(/BRUH! I wish my marriage was this easy|Great price and communication\. Will use again/);
  });

  it("retains the current mobile-service advertising outside the preview", () => {
    previewMode.value = false;
    render(
      <>
        <Hero />
        <Services />
      </>,
    );

    expect(screen.getByRole("heading", { name: "Bringing Tire Service to You." })).toBeInTheDocument();
    expect(screen.getByText("Mobile tire replacement")).toBeInTheDocument();
  });
});
