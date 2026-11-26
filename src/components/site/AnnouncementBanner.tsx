import { Bell } from "lucide-react";

// Thanksgiving notice runs through Thursday, Nov 26 2026 and hides itself from Nov 27 onward.
const BANNER_VISIBLE_BEFORE = new Date(2026, 10, 27);

export const isBannerVisible = (now: Date) => now < BANNER_VISIBLE_BEFORE;

const AnnouncementBanner = () => {
  if (!isBannerVisible(new Date())) return null;

  return (
    <div className="bg-gradient-yellow text-secondary-foreground" role="region" aria-label="Holiday notice">
      <div className="container flex items-center justify-center gap-2 py-2 px-4 text-center">
        <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <p className="text-[0.7rem] sm:text-xs font-semibold tracking-wide leading-snug">
          Closed Thursday, November 26 in observance of Thanksgiving. We are grateful for all of our customers' support.
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBanner;
