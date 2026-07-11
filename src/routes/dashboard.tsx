import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { Badge, Button, Card, PageHeader, Progress, StatCard } from "@/components/ui-kit";
import { achievements, emergencyAlerts, issues, notifications, stats, weeklyActivity } from "@/lib/dummyData";
import {
  BarChart2, Bell, Camera, CheckCircle2, Cloud, FileText, Flame, MapPin, Sparkles, TrendingUp, Users,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Citizen Dashboard — CivicHero AI" }] }),
});

function Dashboard() {
  const recent = issues.slice(0, 5);
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader
          title="Welcome back, Aditi 👋"
          subtitle="Here's what's happening in your city today."
          action={
            <Link to="/report">
              <Button variant="hero"><Camera size={16}/> Quick report</Button>
            </Link>
          }
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total Reports" value={38} delta="+4 this week" icon={<FileText size={20}/>} />
          <StatCard label="Resolved" value={29} delta="+12%" icon={<CheckCircle2 size={20}/>} gradient="bg-success" />
          <StatCard label="Pending" value={9} delta="-2 today" icon={<Flame size={20}/>} gradient="bg-warning" />
          <StatCard label="Area Health" value="78/100" delta="↑ 3 pts" icon={<TrendingUp size={20}/>} gradient="bg-brand-2" />
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          {/* Weekly activity */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Weekly activity</div>
                <div className="text-xl font-bold mt-0.5">Reports & resolutions</div>
              </div>
              <Badge tone="success">This week</Badge>
            </div>
            <div className="h-64 mt-4">
              <ResponsiveContainer>
                <AreaChart data={weeklyActivity}>
                  <defs>
                    <linearGradient id="c1" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0.6}/>
                      <stop offset="100%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="c2" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.7 0.17 155)" stopOpacity={0.5}/>
                      <stop offset="100%" stopColor="oklch(0.7 0.17 155)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="reports" stroke="oklch(0.62 0.19 258)" fill="url(#c1)" strokeWidth={2}/>
                  <Area type="monotone" dataKey="resolved" stroke="oklch(0.7 0.17 155)" fill="url(#c2)" strokeWidth={2}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Weather + Score */}
          <div className="grid gap-5">
            <Card className="bg-hero-gradient text-white overflow-hidden relative">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"/>
              <div className="flex items-center gap-3">
                <Cloud size={28} />
                <div>
                  <div className="text-xs text-white/80">Pune, Maharashtra</div>
                  <div className="text-xl font-bold">28°C · Cloudy</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[{l:"AQI",v:"84"},{l:"Wind",v:"12 kmph"},{l:"Rain",v:"12%"}].map(m=>(
                  <div key={m.l} className="glass rounded-xl py-2">
                    <div className="text-xs text-white/80">{m.l}</div>
                    <div className="font-bold text-sm">{m.v}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="text-sm text-muted-foreground">Contribution points</div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold">2,840</span>
                <span className="text-sm text-success">+150 XP</span>
              </div>
              <div className="mt-3">
                <Progress value={68} />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Silver</span><span>320 XP to Gold</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <Sparkles size={16} className="text-primary"/>
                <span className="text-xs text-muted-foreground">Weekly challenge: 3 sanitation reports</span>
              </div>
            </Card>
          </div>
        </div>

        {/* Recent + Alerts */}
        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Your recent reports</div>
              <Link to="/map" className="text-sm text-primary hover:underline">View all</Link>
            </div>
            <div className="mt-4 divide-y">
              {recent.map((r) => (
                <div key={r.id} className="py-3 flex items-center gap-3">
                  <img src={r.photos[0]} className="w-12 h-12 rounded-xl object-cover" alt=""/>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{r.title}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={12}/> {r.location} · {r.date}</div>
                  </div>
                  <Badge tone={r.status === "Resolved" ? "success" : r.status === "In Progress" ? "info" : "warning"}>{r.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 font-semibold"><Bell size={16}/> Emergency alerts</div>
            <div className="mt-3 space-y-3">
              {emergencyAlerts.map((a) => (
                <motion.div key={a.id} whileHover={{ x: 3 }} className="rounded-xl border p-3 flex items-start gap-3">
                  <div className="text-2xl">{a.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{a.type}</div>
                    <div className="text-xs text-muted-foreground">{a.area} · {a.time}</div>
                  </div>
                  <Badge tone={a.severity === "High" ? "danger" : "warning"}>{a.severity}</Badge>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Achievements + Notifications */}
        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          <Card className="lg:col-span-2">
            <div className="font-semibold">Achievement badges</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
              {achievements.map((a) => (
                <motion.div key={a.name} whileHover={{ y: -3 }} className={`text-center rounded-xl border p-3 ${a.earned ? "bg-primary/5" : "opacity-50 grayscale"}`}>
                  <div className="text-3xl">{a.icon}</div>
                  <div className="text-xs font-medium mt-2">{a.name}</div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div className="font-semibold">Notifications</div>
              <Link to="/notifications" className="text-xs text-primary hover:underline">See all</Link>
            </div>
            <div className="mt-3 space-y-2">
              {notifications.slice(0,4).map(n => (
                <div key={n.id} className="flex gap-2 rounded-xl p-2 hover:bg-muted transition">
                  <span className="text-lg">{n.icon}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{n.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{n.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
