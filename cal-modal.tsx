"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

// Initialise Cal.com once, globally
export function CalInit() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "nevada" });
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#00a3e0" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);
  return null;
}

// Button that opens the Cal modal
export function CalButton({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      data-cal-namespace="nevada"
      data-cal-link="sergi-sande-yag2gq/nevadaautomations"
      data-cal-config='{"layout":"month_view"}'
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}
