import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Badge, Button, Card, PageHeader, Progress } from "@/components/ui-kit";
import { achievements } from "@/lib/dummyData";
import { Mail, MapPin, Phone, Settings } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/profile")({
  component: Profile,
  head: () => ({ meta: [{ title: "Profile — CivicHero AI" }] }),
});

function Profile() {
  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="Profile" action={<Link to="/settings"><Button variant="outline"><Settings size={16}/> Settings</Button></Link>} />

        <Card className="p-8 bg-hero-gradient text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"/>
          <div className="flex flex-wrap items-center gap-5 relative">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aditi" className="w-20 h-20 rounded-2xl bg-white/20"/>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">Aditi Sharma</h2>
              <div className="text-sm text-white/80">Silver Reporter · Level 8</div>
              <div className="flex flex-wrap gap-3 mt-2 text-sm text-white/85">
                <span className="flex items-center gap-1"><Mail size={14}/> aditi@civichero.ai</span>
                <span className="flex items-center gap-1"><Phone size={14}/> +91 •••• 8421</span>
                <span className="flex items-center gap-1"><MapPin size={14}/> MG Road, Pune</span>
              </div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-3xl font-bold">2,840 XP</div>
              <div className="text-xs text-white/80">Rank #12</div>
            </div>
          </div>
          <div className="mt-6">
            <Progress value={68} tone="success"/>
            <div className="flex justify-between mt-2 text-xs text-white/85"><span>Silver</span><span>320 XP to Gold</span></div>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {[
            { l: "Reports submitted", v: 38 },
            { l: "Resolved", v: 29 },
            { l: "Confirmations given", v: 142 },
          ].map(s => (
            <Card key={s.l}>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
              <div className="text-3xl font-bold mt-2">{s.v}</div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <Card>
            <div className="font-semibold">Achievements</div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {achievements.map(a => (
                <div key={a.name} className={`text-center rounded-xl border p-3 ${a.earned ? "bg-primary/5" : "opacity-50 grayscale"}`}>
                  <div className="text-3xl">{a.icon}</div>
                  <div className="text-xs font-medium mt-2">{a.name}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <div className="font-semibold">Certificates</div>
            <div className="mt-4 space-y-3">
              {["Community Hero 2026","Green Warrior Q1","100 Report Milestone"].map(c => (
                <div key={c} className="rounded-xl border p-3 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-hero-gradient grid place-items-center text-white font-bold">🏅</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c}</div>
                    <div className="text-xs text-muted-foreground">Issued by City of Pune</div>
                  </div>
                  <Badge tone="success">Verified</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
