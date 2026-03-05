"use client";

import Header from "@/components/Header";
import { useState } from "react";
import { Save, Github, Globe, Key, Bell } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: "Will",
    email: "will@thinktank.dev",
    githubToken: "github_pat_••••••••••••••••",
    vercelToken: "••••••••••••••••",
    notifications: true,
    autoDeply: true,
    darkMode: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Field = ({ label, value, type = "text", icon: Icon }: any) => (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>
        {Icon && <Icon size={13} />}
        {label}
      </label>
      <input
        type={type}
        defaultValue={value}
        className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2"
        style={{
          background: "var(--background)",
          border: "1px solid var(--card-border)",
          color: "var(--foreground)",
        }}
      />
    </div>
  );

  const Toggle = ({ label, desc, checked, onChange }: any) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="text-sm font-medium text-white">{label}</div>
        <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{desc}</div>
      </div>
      <button
        onClick={onChange}
        className="w-11 h-6 rounded-full relative transition-colors"
        style={{ background: checked ? "var(--accent)" : "var(--card-border)" }}
      >
        <span
          className="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"
          style={{ left: checked ? "calc(100% - 20px)" : "4px" }}
        />
      </button>
    </div>
  );

  return (
    <>
      <Header title="Settings" />
      <div className="flex-1 p-6">
        <div className="max-w-2xl space-y-6">
          {/* Profile */}
          <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold text-white mb-4">Profile</h2>
            <div className="space-y-4">
              <Field label="Name" value={form.name} icon={null} />
              <Field label="Email" value={form.email} type="email" />
            </div>
          </div>

          {/* Integrations */}
          <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold text-white mb-4">Integrations</h2>
            <div className="space-y-4">
              <Field label="GitHub Token" value={form.githubToken} type="password" icon={Github} />
              <Field label="Vercel Token" value={form.vercelToken} type="password" icon={Globe} />
              <Field label="OpenAI API Key" value="sk-••••••••••••••••" type="password" icon={Key} />
            </div>
          </div>

          {/* Preferences */}
          <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold text-white mb-2">Preferences</h2>
            <div className="divide-y" style={{ borderColor: "var(--card-border)" }}>
              <Toggle
                label="Push Notifications"
                desc="Get notified for revenue events and deploys"
                checked={form.notifications}
                onChange={() => setForm(f => ({ ...f, notifications: !f.notifications }))}
              />
              <Toggle
                label="Auto-Deploy"
                desc="Automatically deploy on push to main"
                checked={form.autoDeply}
                onChange={() => setForm(f => ({ ...f, autoDeply: !f.autoDeply }))}
              />
              <Toggle
                label="Dark Mode"
                desc="Always use dark theme"
                checked={form.darkMode}
                onChange={() => setForm(f => ({ ...f, darkMode: !f.darkMode }))}
              />
            </div>
          </div>

          {/* Save */}
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all active:scale-95"
            style={{ background: saved ? "#22c55e" : "var(--accent)" }}
          >
            <Save size={15} />
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>
    </>
  );
}
