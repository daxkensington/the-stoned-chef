"use client";

import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import {
  SEASONALLY_CLOSED,
  SEASONAL_CLOSED_HEADING,
  SEASONAL_REOPEN_TEXT,
} from "@shared/const";

// Open every day, 11am to 7pm ET
const OPEN_DAYS = [0, 1, 2, 3, 4, 5, 6]; // Sunday through Saturday
const OPEN_HOUR = 11;
const CLOSE_HOUR = 19;

// Hours are in Toronto time, not the viewer's local clock
const TORONTO_TIME = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

// Matches Date.getDay() indexes
const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function getTorontoNow(): { day: number; hour: number; min: number } {
  const parts = TORONTO_TIME.formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";

  const day = WEEKDAY_INDEX[part("weekday").replace(/[^A-Za-z]/g, "").slice(0, 3)] ?? 0;
  const hour = parseInt(part("hour"), 10) % 24;
  const min = parseInt(part("minute"), 10);

  return { day, hour, min };
}

function getStatus() {
  const { day, hour, min } = getTorontoNow();

  const isOpenDay = OPEN_DAYS.includes(day);
  const isOpenTime = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  const isOpen = isOpenDay && isOpenTime;

  let nextOpenText = "";
  if (!isOpen) {
    if (isOpenDay && hour < OPEN_HOUR) {
      nextOpenText = `Opens today at ${OPEN_HOUR}:00 AM`;
    } else if (isOpenDay && hour >= CLOSE_HOUR) {
      // Find next open day
      nextOpenText = getNextOpenDay(day);
    } else {
      nextOpenText = getNextOpenDay(day);
    }
  } else {
    const minsLeft = (CLOSE_HOUR - hour) * 60 - min;
    if (minsLeft <= 60) {
      nextOpenText = `Closing in ${minsLeft} min`;
    } else {
      nextOpenText = `Open until 7:00 PM`;
    }
  }

  return { isOpen, nextOpenText };
}

function getNextOpenDay(currentDay: number): string {
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  for (let i = 1; i <= 7; i++) {
    const check = (currentDay + i) % 7;
    if (OPEN_DAYS.includes(check)) {
      return `Opens ${dayNames[check]} at ${OPEN_HOUR}:00 AM`;
    }
  }
  return "Check back soon";
}

export function OpenStatus() {
  const [status, setStatus] = useState({ isOpen: false, nextOpenText: "" });

  useEffect(() => {
    if (SEASONALLY_CLOSED) return;
    setStatus(getStatus());
    const interval = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(interval);
  }, []);

  if (SEASONALLY_CLOSED) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold"
        style={{
          background: "oklch(0.30 0.08 25 / 0.45)",
          color: "oklch(0.86 0.12 45)",
          border: "1px solid oklch(0.55 0.14 35 / 0.55)",
        }}
      >
        <span
          className="w-2 h-2 rounded-full"
          style={{ background: "oklch(0.62 0.18 35)" }}
        />
        {SEASONAL_CLOSED_HEADING}
        <span style={{ opacity: 0.7 }}>·</span>
        <Clock className="w-3 h-3" style={{ opacity: 0.8 }} />
        <span>Reopening {SEASONAL_REOPEN_TEXT}</span>
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
      style={{
        background: status.isOpen ? "oklch(0.30 0.10 145 / 0.3)" : "oklch(0.30 0.08 25 / 0.3)",
        color: status.isOpen ? "oklch(0.75 0.15 145)" : "oklch(0.75 0.10 30)",
        border: `1px solid ${status.isOpen ? "oklch(0.45 0.12 145 / 0.5)" : "oklch(0.45 0.08 25 / 0.5)"}`,
      }}
    >
      <span
        className="w-2 h-2 rounded-full animate-pulse"
        style={{ background: status.isOpen ? "oklch(0.65 0.20 145)" : "oklch(0.55 0.15 25)" }}
      />
      {status.isOpen ? "Open Now" : "Closed"}
      <span style={{ opacity: 0.7 }}>·</span>
      <Clock className="w-3 h-3" style={{ opacity: 0.7 }} />
      <span style={{ opacity: 0.8 }}>{status.nextOpenText}</span>
    </div>
  );
}
