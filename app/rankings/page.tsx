"use client";

import { useState } from "react";
import { Trophy, Search, SlidersHorizontal, MapPin, GraduationCap, ChevronDown, Headphones, Mic, Star, Crown } from "lucide-react";
import { djs } from "@/lib/data";

export default function RankingsPage() {
  const [role, setRole] = useState<"dj" | "hypeman">("dj");

  return (
    <div className="space-y-5">
      {/* header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Rank<span className="text-pink">ings</span>
          </h1>
          <p className="text-xs text-muted mt-1">Top DJs & Hypemen in Enugu</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-pink" />
          </button>
          <img src="https://i.pravatar.cc/100?img=68" className="h-10 w-10 rounded-full border-2 border-pink object-cover" alt="me" />
        </div>
      </header>

      {/* season + search */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-3">
          <Search size={16} className="text-muted" />
          <input placeholder="Search for DJs and hypemen..." className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
          <SlidersHorizontal size={16} className="text-pink" />
        </div>
        <span className="rounded-full border border-border bg-card px-3 py-2 text-xs whitespace-nowrap">🏆 Season 3</span>
      </div>

      {/* role toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-card p-1">
        {(["dj", "hypeman"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              role === r ? "bg-linear-to-r from-pink to-purple glow-pink" : "text-muted"
            }`}
          >
            {r === "dj" ? <Headphones size={16} /> : <Mic size={16} />}
            {r === "dj" ? "DJ" : "Hypeman"}
          </button>
        ))}
      </div>

      {/* filters */}
      <div className="grid grid-cols-2 gap-2">
        <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-left">
          <MapPin size={16} className="text-pink" />
          <div className="flex-1">
            <p className="text-[10px] text-muted leading-none">State</p>
            <p className="text-xs font-semibold mt-1">Enugu</p>
          </div>
          <ChevronDown size={14} className="text-muted" />
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-left">
          <GraduationCap size={16} className="text-pink" />
          <div className="flex-1">
            <p className="text-[10px] text-muted leading-none">University</p>
            <p className="text-xs font-semibold mt-1">UNN / ESUT</p>
          </div>
          <ChevronDown size={14} className="text-muted" />
        </button>
      </div>

      {/* monthly recognition */}
      <section className="rounded-2xl border border-border bg-linear-to-r from-purple/20 via-card to-pink/20 p-4 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-pink">
            <Crown size={14} /> MONTHLY RECOGNITION
          </p>
          <span className="rounded-full bg-card border border-border px-2 py-0.5 text-[10px]">JUNE</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { role: "DJ of the Month", name: "DJ Kaywise", img: "https://i.pravatar.cc/100?img=12" },
            { role: "Hypeman of the Month", name: "Hypeman Lanky", img: "https://i.pravatar.cc/100?img=22" },
          ].map((p) => (
            <div key={p.name} className="rounded-xl bg-black/40 border border-white/10 p-2.5">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img src={p.img} className="h-12 w-12 rounded-full border-2 border-pink object-cover" alt="" />
                  <span className="absolute -bottom-1 -right-1 text-sm">👑</span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-muted">{p.role}</p>
                  <p className="text-xs font-bold truncate">{p.name}</p>
                  <p className="text-[10px] text-pink mt-0.5">#1 This Month</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* top djs */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">Top DJs</h3>
          <button className="text-xs text-muted">This Month ›</button>
        </div>

        <div className="space-y-3">
          {djs.map((dj) => (
            <div
              key={dj.rank}
              className={`flex items-center gap-3 rounded-2xl border p-3 ${
                dj.rank === 1
                  ? "border-pink/50 bg-linear-to-r from-pink/10 via-card to-purple/10"
                  : "border-border bg-card"
              }`}
            >
              <span
                className={`text-2xl font-extrabold w-8 text-center ${
                  dj.rank === 1 ? "text-pink" : dj.rank === 2 ? "text-white/70" : "text-orange-400"
                }`}
              >
                {dj.rank}
              </span>
              <div className="relative">
                <img src={dj.image} alt="" className="h-14 w-14 rounded-full border-2 border-pink object-cover" />
                <span className="absolute -bottom-1 -right-1 text-xs">
                  {dj.rank === 1 ? "👑" : dj.rank === 2 ? "🥈" : "🥉"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="flex items-center gap-1 text-sm font-bold truncate">
                  {dj.name} <span className="text-blue-400 text-xs">✔</span>
                </p>
                <p className="flex items-center gap-1 text-[11px] text-muted">
                  <Star size={11} className="text-yellow-400 fill-yellow-400" /> {dj.rating} · {dj.events} events
                </p>
                <p className="text-[11px] text-pink">📊 {dj.engagement} engagement</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] text-green-400">▲ +{dj.delta}</span>
                <button className="rounded-lg bg-pink/15 border border-pink/40 px-3 py-1.5 text-[10px] font-semibold text-pink">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}