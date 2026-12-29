"use client";

import { useEffect, useState } from "react";

function diff(target: string) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  const d = Math.floor(ms / 864e5);
  const h = Math.floor((ms % 864e5) / 36e5);
  const m = Math.floor((ms % 36e5) / 6e4);
  const s = Math.floor((ms % 6e4) / 1000);
  return { d, h, m, s };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Big 4-box countdown for featured card */
export function BigCountdown({ target }: { target: string }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const boxes = [
    { v: t.d, l: "DAYS" },
    { v: t.h, l: "HRS" },
    { v: t.m, l: "MIN" },
    { v: t.s, l: "SEC" },
  ];

  return (
    <div className="flex items-center gap-2">
      {boxes.map((b, i) => (
        <div key={b.l} className="flex items-center gap-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card/80 px-3 py-2 min-w-[68px]">
            <span className="text-2xl font-bold text-pink leading-none">{pad(b.v)}</span>
            <span className="text-[10px] tracking-wider text-muted mt-1">{b.l}</span>
          </div>
          {i < boxes.length - 1 && <span className="text-pink/60 font-bold -mt-3">:</span>}
        </div>
      ))}
    </div>
  );
}

/** Inline pill countdown for Saved cards */
export function PillCountdown({ target }: { target: string }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-xs font-medium text-white border border-white/10">
      <span className="text-pink">◷</span>
      {t.d}d : {pad(t.h)}h : {pad(t.m)}m
    </span>
  );
}