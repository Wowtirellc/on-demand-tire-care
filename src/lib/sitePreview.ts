import { useEffect, useState } from "react";

// Public hosting domains must retain the existing site until rollout is approved.
export const isPreviewHost = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  (hostname !== "on-demand-tire-care.lovable.app" &&
    [".lovable.app", ".lovable.dev"].some((suffix) => hostname.endsWith(suffix)));

export const usePreviewContent = () => {
  const [preview] = useState(() =>
    typeof window !== "undefined" && isPreviewHost(window.location.hostname),
  );
  return preview;
};