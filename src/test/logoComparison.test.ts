import { describe, it, expect } from "vitest";
import { isPreviewHost } from "@/components/site/LogoComparison";

describe("WOW Tire logo preview gate", () => {
  it("shows the proposed logo on a Lovable preview host", () => {
    expect(
      isPreviewHost("id-preview--43739877-7661-4c4c-92df-314cd2ab44a9.lovable.app"),
    ).toBe(true);
  });

  it("shows the proposed logo while developing locally", () => {
    expect(isPreviewHost("localhost")).toBe(true);
    expect(isPreviewHost("127.0.0.1")).toBe(true);
  });

  it("hides the proposed logo on the live domain", () => {
    expect(isPreviewHost("www.wowtires.com")).toBe(false);
    expect(isPreviewHost("wowtires.com")).toBe(false);
    expect(isPreviewHost("on-demand-tire-care.lovable.app")).toBe(false);
  });
});
