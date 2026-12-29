import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "COUNTDOWN — Enugu Campus Events",
  description: "Find your people. Events, hangouts & hype in Enugu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* phone-width shell */}
        <main className="mx-auto w-full max-w-[480px] min-h-dvh px-4 pb-28 pt-4">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}