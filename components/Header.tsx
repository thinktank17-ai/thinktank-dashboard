"use client";

import { Bell, Search, User } from "lucide-react";
import { useState } from "react";

export default function Header({ title }: { title: string }) {
  const [search, setSearch] = useState("");

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b"
      style={{ borderColor: "var(--card-border)", background: "var(--background)" }}>
      <div>
        <h1 className="text-xl font-bold text-white">{title}</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm rounded-lg outline-none w-52 transition-all focus:w-64"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-white/5"
          style={{ border: "1px solid var(--card-border)" }}>
          <Bell size={17} style={{ color: "var(--muted)" }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
        </button>

        {/* Avatar */}
        <button className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
          style={{ background: "var(--accent)" }}>
          W
        </button>
      </div>
    </header>
  );
}
