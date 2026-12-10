"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/**
 * Live India Standard Time. Server output is the static IST label, so the
 * time is understandable before the script runs; the clock then updates every
 * 30 seconds and is cleaned up on unmount.
 */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = (): void => {
      setTime(`${formatter.format(new Date())} IST`);
    };

    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  return <span className="tabular-nums">{time ?? "IST (UTC+5:30)"}</span>;
}
