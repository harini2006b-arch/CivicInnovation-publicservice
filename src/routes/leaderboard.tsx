import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Badge, Card, PageHeader } from "@/components/ui-kit";
import { achievements, leaderboard } from "@/lib/dummyData";
import { Trophy, Medal, Award } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/leaderboard")({
  component: Rewards,
  head: () => ({ meta: [{ title: "Rewards & Leaderboard — CivicHero AI" }] }),
});

function Rewards() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="Rewards & leaderboard" subtitle="Compete. Contribute. Climb the ranks." />

        <div className="grid lg:grid-cols-3 gap-5">
          <Card className="bg-hero-gradient text-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"/>
            <Trophy size={32}/>
            <div className="text-xs text-white/80 mt-4">Your rank</div>
            <div className="text-4xl font-bold">#12</div>
            <div className="text-sm mt-1 text-white/85">of 84,921 citizens</div>
          </Card>
          <Card>
            <Medal size={28} className="text-warning"/>
            <div className="text-xs text-muted-foreground mt-4">Total XP</div>
            <div className="text-4xl font-bold">2,840</div>
            <div className="text-sm mt-1 text-success">+150 this week</div>
          </Card>
          <Card>
            <Award size={28} className="text-primary"/>
            <div className="text-xs text-muted-foreground mt-4">Badges earned</div>
            <div className="text-4xl font-bold">4 / 12</div>
            <div className="text-sm mt-1 text-muted-foreground">2 close to unlock</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Top citizens this month</div>
              <Badge tone="info">Weekly</Badge>
            </div>
            <div className="mt-4 divide-y">
              {leaderboard.map((l) => (
                <motion.div key={l.rank} whileHover={{ x: 3 }} className="flex items-center gap-3 py-3">
                  <div className={`w-9 h-9 rounded-xl grid place-items-center font-bold text-sm ${l.rank <= 3 ? "bg-hero-gradient text-white" : "bg-muted"}`}>
                    {l.rank}
                  </div>
                  <img src={l.avatar} className="w-10 h-10 rounded-full bg-muted" alt=""/>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{l.name}</div>
                    <div className="text-xs text-muted-foreground">{l.area} · {l.reports} reports</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm">{l.xp.toLocaleString()} XP</div>
                    {l.rank === 1 && <Badge tone="warning">🏆 Champion</Badge>}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="font-semibold">Your achievements</div>
            <div className="mt-4 space-y-3">
              {achievements.map((a) => (
                <div key={a.name} className={`flex items-center gap-3 rounded-xl border p-3 ${a.earned ? "" : "opacity-60"}`}>
                  <div className="text-2xl">{a.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{a.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{a.desc}</div>
                  </div>
                  {a.earned ? <Badge tone="success">Earned</Badge> : <Badge>Locked</Badge>}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
