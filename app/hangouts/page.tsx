"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  GraduationCap,
  MapPin,
  ChevronDown,
  Bookmark,
  Clock,
  MessageCircle,
  Zap,
  Music,
  Film,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

type HangoutRow = {
  id: string;
  tag: string;
  title: string;
  place: string;
  when: string;
  host: string;
  host_meta: string;
  host_image: string;
  meeting_point: string;
  time: string;
  going: number;
  spots_left: number;
  image: string;
};

const tagIcon: Record<string, React.ReactNode> = {
  "CAMPUS RAVE": <Zap size={11} />,
  "FOOD & GAMES": <Music size={11} />,
  "MOVIE NIGHT": <Film size={11} />,
};

export default function HangoutsPage() {
  const [uni, setUni] = useState("UNN");
  const [hangouts, setHangouts] = useState<HangoutRow[]>([]);

  useEffect(() => {
    supabase
      .from("hangouts")
      .select("*")
      .then(({ data }) => setHangouts((data as HangoutRow[]) ?? []));
  }, []);

  return (
    <div className="space-y-5">
      {/* header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-pink to-purple text-sm font-bold">
            C
          </div>
          <div>
            <p className="text-sm font-extrabold">
              COUNT<span className="text-pink">DOWN</span>
            </p>
            <p className="text-[9px] text-muted tracking-wider">
              ENUGU · CAMPUS EVENTS
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card">
            🔍
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card relative">
            🔔
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-pink" />
          </button>
        </div>
      </header>

      {/* title */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-extrabold">Hangouts</h1>
          <div className="h-1 w-12 rounded-full bg-pink mt-2" />
        </div>
        <p className="text-right text-[11px] text-muted leading-tight">
          Find your <span className="text-white font-semibold">people ✨</span>
          <br />
          {hangouts.length} hangouts near you in Enugu 📍
        </p>
      </div>

      {/* filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <button className="flex items-center gap-1.5 rounded-full bg-linear-to-r from-pink to-purple px-3 py-2 text-xs font-semibold whitespace-nowrap">
          <Calendar size={13} /> By Event <ChevronDown size={12} />
        </button>
        <button className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs whitespace-nowrap">
          <GraduationCap size={13} /> By University <ChevronDown size={12} />
        </button>
        <button className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs whitespace-nowrap">
          <MapPin size={13} /> By Location <ChevronDown size={12} />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {["UNN", "ESUT", "GOUNI", "CCU", "Caritas"].map((u) => (
            <button
              key={u}
              onClick={() => setUni(u)}
              className={`rounded-full px-3 py-1.5 text-xs border ${
                uni === u
                  ? "border-pink bg-pink/15 text-pink font-semibold"
                  : "border-border bg-card text-muted"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1 text-xs">
          📍 Enugu <ChevronDown size={12} />
        </button>
      </div>

      {/* hangout cards */}
      <div className="space-y-4">
        {hangouts.map((h) => (
          <div
            key={h.id}
            className="rounded-2xl border border-border bg-card overflow-hidden"
          >
            {/* image */}
            <div className="relative h-36">
              <img
                src={h.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
              <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-pink px-2.5 py-1 text-[10px] font-bold">
                {tagIcon[h.tag]} {h.tag}
              </span>
              <button className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/50 backdrop-blur">
                <Bookmark size={14} />
              </button>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <h3 className="text-lg font-extrabold leading-tight">
                    {h.title}
                  </h3>
                  <p className="text-[11px] text-white/80">📍 {h.place}</p>
                </div>
                <span className="rounded-full bg-black/60 backdrop-blur px-2.5 py-1 text-[10px] font-bold border border-white/10">
                  {h.when}
                </span>
              </div>
            </div>

            {/* body */}
            <div className="p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={h.host_image}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover border border-border"
                  />
                  <div>
                    <p className="text-[10px] text-muted leading-none">
                      Hosted by
                    </p>
                    <p className="text-xs font-bold flex items-center gap-1">
                      {h.host} <span className="text-blue-400">✔</span>
                    </p>
                    <p className="text-[10px] text-muted">{h.host_meta}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end -space-x-2 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/40?img=${i + 30}`}
                        className="h-6 w-6 rounded-full border-2 border-card object-cover"
                        alt=""
                      />
                    ))}
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-card border-2 border-card text-[9px]">
                      +1
                    </span>
                  </div>
                  <p className="text-[10px]">
                    <span className="text-white font-semibold">
                      {h.going} Going
                    </span>
                    <span className="text-pink"> · {h.spots_left} Spots Left</span>
                  </p>
                  <div className="mt-1 h-1 w-28 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-pink to-purple"
                      style={{
                        width: `${(h.going / (h.going + h.spots_left)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-border">
                <div>
                  <p className="text-[10px] text-muted flex items-center gap-1">
                    📍 Meeting Point
                  </p>
                  <p className="text-xs font-semibold">{h.meeting_point}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted flex items-center gap-1">
                    <Clock size={10} /> Time
                  </p>
                  <p className="text-xs font-semibold">{h.time}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button className="rounded-xl bg-linear-to-r from-pink to-purple py-2.5 text-xs font-bold glow-pink">
                  Join Hangout →
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-xl border border-green-500/40 bg-green-500/10 py-2.5 text-xs font-semibold text-green-400">
                  <MessageCircle size={14} /> Share to WhatsApp
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* floating create button */}
      <div className="pointer-events-none fixed bottom-24 inset-x-0 flex justify-center z-40">
        <button className="pointer-events-auto rounded-full bg-linear-to-r from-pink to-purple px-5 py-3 text-sm font-bold glow-pink">
          ⊕ Create Hangout
        </button>
      </div>
    </div>
  );
}