"use client";

import { useState } from "react";
import { Bell, Search, Bookmark, Users, X } from "lucide-react";
import { savedEvents } from "@/lib/data";
import { PillCountdown } from "@/components/Countdown";

const filters = ["Upcoming", "Going", "Interested"];

export default function SavedPage() {
  const [filter, setFilter] = useState("Upcoming");

  return (
    <div className="space-y-5">
      {/* header */}
      <header className="flex items-center justify-between">
        <p className="text-xl font-extrabold tracking-tight">COUNT<span className="text-pink">DOWN</span></p>
        <div className="flex gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">🔍</button>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card relative">
            🔔<span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-pink" />
          </button>
        </div>
      </header>

      {/* title */}
      <div>
        <h1 className="text-4xl font-extrabold">Saved</h1>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs text-muted">Your wishlist of events you're hyped for</p>
          <span className="flex items-center gap-1 rounded-full border border-pink/40 bg-pink/10 px-3 py-1 text-[11px] font-semibold text-pink">
            <Bookmark size={11} className="fill-pink" /> {savedEvents.length} saved
          </span>
        </div>
      </div>

      {/* filter pills */}
      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              filter === f ? "bg-linear-to-r from-pink to-purple glow-pink" : "border border-border bg-card text-muted"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* cards */}
      <div className="space-y-4">
        {savedEvents.map((e) => (
          <div key={e.id} className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="relative h-40">
              <img src={e.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-black/40" />
              <div className="absolute left-3 top-3">
                <PillCountdown target={e.target} />
              </div>
              <button className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-pink/20 border border-pink/50">
                <Bookmark size={14} className="text-pink fill-pink" />
              </button>
            </div>

            <div className="p-3 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold">{e.title}</h3>
                <span className="text-[10px] font-semibold text-pink">{e.dateLabel}</span>
              </div>
              <p className="text-[11px] text-muted">
                📍 {e.location} · 🔥 Hype level · <span className="text-white">Very Hyped</span> 🔥🔥🔥🔥
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button className="flex items-center justify-center gap-1 rounded-xl border border-border py-2 text-[10px] text-muted">
                  <X size={12} /> Remove
                </button>
                <button className="rounded-xl bg-linear-to-r from-pink to-purple py-2 text-[11px] font-bold glow-pink">
                  See Event
                </button>
                <button className="flex items-center justify-center gap-1 rounded-xl border border-purple/40 bg-purple/10 py-2 text-[10px] text-purple-300">
                  <Users size={12} /> Find Hangout
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* end note */}
      <div className="rounded-2xl border border-dashed border-border p-6 text-center">
        <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-card border border-border mb-2">
          <Bookmark size={14} className="text-pink" />
        </div>
        <p className="text-sm font-semibold">All caught up!</p>
        <p className="text-[11px] text-muted mt-1">Events you save will appear here for easy access.</p>
      </div>
    </div>
  );
}