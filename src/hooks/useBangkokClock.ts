"use client";

import { useEffect, useState } from "react";

export function useBangkokClock(fallback = "2026-12-27 · 22:25 ICT") {
  const [clock, setClock] = useState(fallback);

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const d = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Bangkok",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(now);
        const t = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Bangkok",
          hour: "2-digit",
          minute: "2-digit",
        }).format(now);
        setClock(`${d} · ${t} ICT`);
      } catch {
        setClock(fallback);
      }
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [fallback]);

  return clock;
}
