"use client";

import { useEffect, useState } from "react";
import { WebFeedbackOverlay } from "circle-to-fix";

export function FeedbackOverlay() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <WebFeedbackOverlay
      token={process.env.NEXT_PUBLIC_CIRCLE_TO_FIX_TOKEN}
      getAppState={() => ({
        route: window.location.pathname,
        theme: document.documentElement.classList.contains("dark")
          ? "dark"
          : "light",
      })}
    />
  );
}
