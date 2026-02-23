"use client";

import { useEffect, useState } from "react";

const DEADLINE = new Date("2026-04-15T00:00:00-04:00").getTime();

function calcRemaining() {
  const diff = Math.max(0, DEADLINE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState(calcRemaining);

  useEffect(() => {
    const id = setInterval(() => setTime(calcRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { value: time.days, label: "Days" },
    { value: time.hours, label: "Hours" },
    { value: time.minutes, label: "Min" },
    { value: time.seconds, label: "Sec" },
  ];

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl mb-6">
         <span className="text-brand-green">Tax Deadline</span>
      </h2>
      <div className="flex gap-4 md:gap-6">
        {blocks.map((b) => (
          <div
            key={b.label}
            className="flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-brand-black/60 border border-brand-green/20 backdrop-blur-sm"
            style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
          >
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold tabular-nums text-white leading-none">
              {String(b.value).padStart(2, "0")}
            </span>
            <span className="text-[10px] md:text-xs lg:text-sm uppercase tracking-wider text-brand-green/70 mt-2">
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
