import { describe, it, expect } from "vitest";
import { isBannerVisible } from "@/components/site/AnnouncementBanner";

describe("Thanksgiving banner visibility", () => {
  it("shows on Thanksgiving Day itself", () => {
    expect(isBannerVisible(new Date(2026, 10, 26, 9, 0))).toBe(true);
  });

  it("hides from Friday morning onward", () => {
    expect(isBannerVisible(new Date(2026, 10, 27, 0, 1))).toBe(false);
    expect(isBannerVisible(new Date(2026, 10, 27, 8, 30))).toBe(false);
  });

  it("shows the night before", () => {
    expect(isBannerVisible(new Date(2026, 10, 25, 23, 59))).toBe(true);
  });
});
