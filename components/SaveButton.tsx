"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { supabase } from "@/lib/supabase";

function getDeviceId() {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("device_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("device_id", id);
  }
  return id;
}

export default function SaveButton({ eventId }: { eventId: string }) {
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    const deviceId = getDeviceId();
    supabase
      .from("saved")
      .select("id")
      .eq("event_id", eventId)
      .eq("device_id", deviceId)
      .maybeSingle()
      .then(({ data }) => setSavedId(data?.id ?? null));
  }, [eventId]);

  async function toggle() {
    const deviceId = getDeviceId();
    if (savedId) {
      await supabase.from("saved").delete().eq("id", savedId);
      setSavedId(null);
    } else {
      const { data } = await supabase
        .from("saved")
        .insert({ event_id: eventId, device_id: deviceId })
        .select("id")
        .single();
      setSavedId(data?.id ?? null);
    }
  }

  return (
    <button
      onClick={toggle}
      className={`grid h-8 w-8 place-items-center rounded-full border ${
        savedId
          ? "bg-pink/30 border-pink"
          : "bg-black/50 border-white/10 backdrop-blur"
      }`}
    >
      <Bookmark
        size={14}
        className={savedId ? "text-pink fill-pink" : "text-white"}
      />
    </button>
  );
}