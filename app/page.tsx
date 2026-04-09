"use client";

import CalendarApp from "@/components/calendar/CalendarApp";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen py-6 px-4 sm:py-10 sm:px-6 lg:px-8">
      <CalendarApp />
    </main>
  );
}
