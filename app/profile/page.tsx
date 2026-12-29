"use client";

import { useState } from "react";
import { Settings, Edit3, MapPin, GraduationCap, Plus, Lock, ChevronRight, Clock } from "lucide-react";
import { profileEvents } from "@/lib/data";

const tabs = ["My Events", "My Hangouts", "My Private Events", "Reviews"];

export default function ProfilePage() {
  const [tab, setTab] = useState("My Events");

  return (
    <div className="space-y-5">
      {/* header */}
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Profile</h1>
        <div className="flex gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Settings size={16} />
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Edit3 size={16} />
          </button>
        </div>
      </header>

      {/* identity */}
      <section className="flex gap-3">
        <div className="relative shrink-0">
          <div className="p-0.5 rounded-full bg-linear-to-br from-pink to-purple glow-pink">
            <img src="https://i.pravatar.cc/150?img=68" alt="" className="h-20 w-20 rounded-full border-2 border-bg object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 grid h-6 w-6 place-items-center rounded-full bg-pink text-white text-sm font-bold border-2 border-bg">
            +
          </button>
        </div>
        <div className="flex-1 min-w-0">
          <p className="flex items-center gap-1.5 text-lg font-extrabold">
            Cormac <span className="text-pink text-sm">✔</span>
          </p>
          <div className="flex gap-1.5 mt-1">
            <span className="rounded-md bg-purple/20 border border-purple/40 px-2 py-0.5 text-[10px] text-purple-200">👤 Attendee</span>
            <span className="rounded-md bg-pink/15 border border-pink/40 px-2 py-0.5 text-[10px] text-pink">⭐ Organiser</span>
          </div>
          <p className="mt-1.5 text-[11px] text-muted leading-snug">
            Creating unforgettable nights in Enugu. Music, people & good vibes only 🎧
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
            <MapPin size={11} className="text-pink" /> Enugu, Nigeria
          </p>
          <div className="flex items-center justify-between mt-1">
            <p className="flex items-center gap-1 text-[11px] text-muted">
              <GraduationCap size={11} className="text-pink" /> University of Nigeria, Nsukka (UNN)
            </p>
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="grid grid-cols-3 rounded-2xl border border-border bg-card py-3">
        {[
          { n: "12", l: "Events Attended" },
          { n: "45", l: "Following" },
          { n: "120", l: "Followers" },
        ].map((s, i) => (
          <div key={s.l} className={`text-center ${i < 2 ? "border-r border-border" : ""}`}>
            <p className="text-xl font-extrabold">{s.n}</p>
            <p className="text-[10px] text-muted mt-0.5">{s.l}</p>
          </div>
        ))}
      </section>

      {/* actions */}
      <section className="grid grid-cols-2 gap-2">
        <button className="flex items-center justify-center gap-1.5 rounded-xl bg-pink py-3 text-xs font-bold glow-pink">
          <Plus size={15} /> Publish Event
        </button>
        <button className="flex items-center justify-center gap-1.5 rounded-xl border border-pink/40 bg-card py-3 text-xs font-bold text-pink">
          <Lock size={14} /> Host Private Event
        </button>
      </section>

      {/* tabs */}
      <div className="flex gap-4 border-b border-border overflow-x-auto no-scrollbar">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-2 text-xs whitespace-nowrap relative ${
              tab === t ? "text-white font-bold" : "text-muted"
            }`}
          >
            {t}
            {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink rounded-full" />}
          </button>
        ))}
      </div>

      {/* events */}
      <div className="space-y-3">
        {profileEvents.map((e) => (
          <div key={e.id} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
            <div className="relative shrink-0">
              <img src={e.image} alt="" className="h-20 w-20 rounded-xl object-cover" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-black/80 border border-white/20 px-2 py-0.5 text-[8px] font-bold whitespace-nowrap">
                {e.dateLabel}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${e.status === "Draft" ? "bg-purple-400" : "bg-pink"}`} />
                <span className={`text-[10px] font-semibold ${e.status === "Draft" ? "text-purple-300" : "text-pink"}`}>
                  {e.status}
                </span>
              </div>
              <p className="text-sm font-bold truncate mt-0.5">{e.title}</p>
              {e.hype > 0 ? (
                <p className="text-[11px] text-pink">🔥 Very Hyped</p>
              ) : (
                <span className="inline-block rounded bg-purple/20 px-1.5 text-[10px] text-purple-200">Private</span>
              )}
              <p className="text-[11px] text-muted flex items-center gap-1 mt-0.5">
                <MapPin size={10} /> {e.location}
              </p>
              {e.status !== "Draft" && (
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[11px] text-muted flex items-center gap-1">
                    <Clock size={10} /> {e.day} · {e.time}
                  </p>
                  <button className="flex items-center gap-0.5 rounded-lg border border-border bg-black/30 px-2.5 py-1 text-[10px] font-semibold">
                    Manage <ChevronRight size={11} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}