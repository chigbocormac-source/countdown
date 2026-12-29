"use client";
import Logo from "@/components/Logo";
import { useEffect, useState } from "react";
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Bell,
  Flame,
  Calendar,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { BigCountdown } from "@/components/Countdown";
import SaveButton from "@/components/SaveButton";

type EventRow = {
  id: string;
  title: string;
  date_label: string;
  day: string;
  time: string;
  location: string;
  hype: number;
  image: string;
  featured: boolean;
  target: string | null;
  going: string | null;
};

export default function HomePage() {
  const [all, setAll] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("events")
      .select("*")
      .then(({ data, error }) => {
        console.log("events:", data, error);
        setAll((data as EventRow[]) ?? []);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-muted text-sm p-8">Loading events...</p>;
  }

  if (all.length === 0) {
    return (
      <p className="text-muted text-sm p-8">
        No events found — check table / RLS.
      </p>
    );
  }

  const featured = all.find((e) => e.featured) ?? all[0];
  const events = all.filter((e) => e.id !== featured.id);

  return (
    <div className="space-y-5">
      {/* header */}
      <header className="flex items-center justify-between">
        <div>
<div className="flex items-center gap-2">
  <Logo size={60} />
           <h1 className="text-2xl font-extrabold tracking-tight">
             COUNT<span className="text-[#e91fff]">DOWN</span>
             </h1>
       </div>
          <button className="mt-1 flex items-center gap-1 text-xs text-muted">
            <MapPin size={12} className="text-pink" /> Enugu, NG
            <ChevronRight size={12} className="rotate-90" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-pink" />
          </button>
          <div className="h-10 w-10 rounded-full border-2 border-pink overflow-hidden">
            <img
              src="https://i.pravatar.cc/100?img=68"
              alt="me"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* search */}
      <div className="flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 py-3">
          <Search size={16} className="text-muted" />
          <input
            placeholder="Search events, artists, hangouts..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-pink to-purple glow-pink">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* featured */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card">
        <div className="relative h-56">
          <img
            src={featured.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-card via-card/40 to-transparent" />

          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-black/50 backdrop-blur px-3 py-1 text-[10px] font-semibold tracking-wide border border-white/10">
              ⚡ FEATURED EVENT
            </span>
          </div>
          <span className="absolute right-3 top-3 rounded-full bg-pink/20 border border-pink/40 px-3 py-1 text-[10px] font-semibold text-pink">
            🔥 {featured.hype}% Hype
          </span>

          <div className="absolute bottom-3 left-3 right-3">
            <h2 className="text-2xl font-extrabold leading-tight">
              {featured.title.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="text-pink">
                {featured.title.split(" ").slice(2).join(" ")}
              </span>
            </h2>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/80">
              <MapPin size={12} /> {featured.location}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/80">
              <Calendar size={12} /> {featured.date_label} · {featured.time}
              <span className="ml-2 flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/40?img=${i + 20}`}
                    className="h-5 w-5 rounded-full border border-bg object-cover"
                  />
                ))}
              </span>
              <span className="ml-1 text-pink">{featured.going}</span>
            </p>
          </div>
        </div>

        <div className="p-4">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-wider text-pink">
            <span className="h-1.5 w-1.5 rounded-full bg-pink" /> LIVE COUNTDOWN
          </p>
          <BigCountdown target={featured.target ?? "2027-02-15T20:00:00.000Z"} />
          <div className="mt-4 flex justify-end">
            <button className="flex items-center gap-2 rounded-xl bg-linear-to-r from-pink to-purple px-5 py-2.5 text-sm font-semibold glow-pink">
              Get Tickets <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* upcoming */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">Upcoming Events</h3>
          <button className="flex items-center gap-1 text-xs text-pink">
            See All <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {events.map((e) => (
            <div
              key={e.id}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
            >
              <img
                src={e.image}
                alt=""
                className="h-16 w-20 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold">{e.title}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
                  <Calendar size={11} className="text-pink shrink-0" />{" "}
                  {e.date_label} · {e.time}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-muted">
                  <MapPin size={11} className="text-pink shrink-0" />{" "}
                  {e.location}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="flex items-center gap-1 rounded-full bg-pink/10 border border-pink/30 px-2 py-1 text-[10px] font-semibold text-pink">
                  <Flame size={10} /> {e.hype}%
                </span>
                <SaveButton eventId={e.id} />
                <ChevronRight size={16} className="text-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}