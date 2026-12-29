"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, Users, Bookmark, User } from "lucide-react";

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/rankings", label: "Rankings", icon: Trophy },
  { href: "/hangouts", label: "Hangouts", icon: Users },
  { href: "/saved", label: "Saved", icon: Bookmark },
  { href: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50">
      <div className="mx-auto max-w-[480px] px-3 pb-3">
        <div className="relative rounded-2xl border border-border bg-[#0c0616]/95 backdrop-blur-xl px-2 py-2 flex items-center justify-between shadow-[0_-8px_40px_rgba(0,0,0,0.6)]">
          {tabs.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-1 flex-col items-center gap-1 py-1.5"
              >
                {active && (
                  <span className="absolute -top-2 h-1 w-8 rounded-full bg-pink glow-pink" />
                )}
                <Icon
                  size={20}
                  className={active ? "text-pink" : "text-muted"}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span className={`text-[10px] ${active ? "text-pink font-semibold" : "text-muted"}`}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}