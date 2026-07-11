import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, PageHeader } from "@/components/ui-kit";
import { useTheme } from "@/lib/theme";
import { Bell, Globe, Lock, Moon, Palette, ShieldCheck, Sun, User } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings — CivicHero AI" }] }),
});

function SettingsPage() {
  const { theme, toggle } = useTheme();
  const [lang, setLang] = useState("English");
  const [notif, setNotif] = useState({ email: true, push: true, sms: false });

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="Settings" subtitle="Personalize your CivicHero experience." />

        <div className="grid md:grid-cols-2 gap-5">
          <Card>
            <div className="flex items-center gap-2 font-semibold"><Palette size={18}/> Appearance</div>
            <div className="mt-4 space-y-3">
              <button onClick={toggle} className="w-full flex items-center justify-between rounded-xl border p-3 hover:bg-muted">
                <span className="flex items-center gap-2">{theme === "dark" ? <Moon size={16}/> : <Sun size={16}/>} Theme</span>
                <span className="text-sm text-muted-foreground capitalize">{theme}</span>
              </button>
              <div className="rounded-xl border p-3 flex items-center justify-between">
                <span>Reduce motion</span>
                <Toggle/>
              </div>
              <div className="rounded-xl border p-3 flex items-center justify-between">
                <span>High contrast</span>
                <Toggle/>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 font-semibold"><Bell size={18}/> Notifications</div>
            <div className="mt-4 space-y-3">
              {(["email","push","sms"] as const).map(k => (
                <label key={k} className="rounded-xl border p-3 flex items-center justify-between">
                  <span className="capitalize">{k} alerts</span>
                  <input type="checkbox" checked={notif[k]} onChange={(e)=>setNotif({...notif, [k]: e.target.checked})} className="accent-primary w-5 h-5"/>
                </label>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 font-semibold"><Globe size={18}/> Language</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {["English","हिन्दी","मराठी","தமிழ்","తెలుగు","বাংলা"].map(l => (
                <button key={l} onClick={()=>setLang(l)} className={`rounded-xl border p-3 text-sm text-left transition ${lang===l?"bg-primary text-primary-foreground border-primary":"hover:bg-muted"}`}>{l}</button>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 font-semibold"><ShieldCheck size={18}/> Privacy & security</div>
            <div className="mt-4 space-y-3">
              {[
                { icon: Lock, label: "Change password" },
                { icon: User, label: "Manage sessions" },
                { icon: ShieldCheck, label: "Two-factor authentication" },
              ].map(({ icon: Icon, label }) => (
                <button key={label} className="w-full rounded-xl border p-3 flex items-center gap-3 hover:bg-muted">
                  <Icon size={16}/> <span className="text-sm">{label}</span>
                  <span className="ml-auto text-xs text-muted-foreground">›</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Toggle() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={()=>setOn(!on)} className={`w-11 h-6 rounded-full transition ${on?"bg-primary":"bg-muted"} relative`} aria-label="toggle">
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition ${on?"translate-x-5":""}`}/>
    </button>
  );
}
