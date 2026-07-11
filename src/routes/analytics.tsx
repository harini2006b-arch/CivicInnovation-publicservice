import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, PageHeader, StatCard } from "@/components/ui-kit";
import { areaHealth, categoryDistribution, monthlyTrend, stats } from "@/lib/dummyData";
import { Users, TrendingUp, FileText, CheckCircle2 } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, PolarAngleAxis, PolarGrid,
  Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics — CivicHero AI" }] }),
});

function Analytics() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="City analytics" subtitle="Live performance across departments and areas." />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Reports" value={stats.totalReports.toLocaleString()} delta={`+${stats.monthlyGrowth}%`} icon={<FileText size={20}/>}/>
          <StatCard label="Resolved" value={stats.resolved.toLocaleString()} delta="+12.3%" icon={<CheckCircle2 size={20}/>} gradient="bg-success"/>
          <StatCard label="Citizens" value={stats.citizens.toLocaleString()} delta="+2,140" icon={<Users size={20}/>} gradient="bg-brand-2"/>
          <StatCard label="City health" value={`${stats.cityHealth}/100`} delta="↑ 4 pts" icon={<TrendingUp size={20}/>} gradient="bg-warning"/>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          <Card className="lg:col-span-2">
            <div className="font-semibold">Monthly reports vs resolutions</div>
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)"/>
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }}/>
                  <Legend/>
                  <Line type="monotone" dataKey="reports" stroke="oklch(0.62 0.19 258)" strokeWidth={2.5} dot={false}/>
                  <Line type="monotone" dataKey="resolved" stroke="oklch(0.7 0.17 155)" strokeWidth={2.5} dot={false}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="font-semibold">Category mix</div>
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={categoryDistribution} innerRadius={55} outerRadius={90} paddingAngle={2} dataKey="value">
                    {categoryDistribution.map((c, i) => <Cell key={i} fill={c.color}/>)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
              {categoryDistribution.map(c => (
                <div key={c.name} className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background: c.color}}/> {c.name} <span className="ml-auto text-muted-foreground">{c.value}%</span></div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-6">
          <Card>
            <div className="font-semibold">Area health radar</div>
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <RadarChart data={[
                  { m: "Roads", v: 76 }, { m: "Clean", v: 82 }, { m: "Water", v: 88 },
                  { m: "Light", v: 84 }, { m: "Drain", v: 68 }, { m: "Safety", v: 80 },
                ]}>
                  <PolarGrid stroke="var(--color-border)"/>
                  <PolarAngleAxis dataKey="m" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}/>
                  <Radar dataKey="v" stroke="oklch(0.62 0.19 258)" fill="oklch(0.62 0.19 258)" fillOpacity={0.35}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <div className="font-semibold">Department performance</div>
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <BarChart data={[
                  { d: "Roads", pending: 32, resolved: 145 },
                  { d: "Sanitation", pending: 21, resolved: 210 },
                  { d: "Electricity", pending: 14, resolved: 98 },
                  { d: "Water", pending: 9, resolved: 76 },
                  { d: "Traffic", pending: 12, resolved: 54 },
                  { d: "Forest", pending: 5, resolved: 32 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)"/>
                  <XAxis dataKey="d" stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12}/>
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }}/>
                  <Legend/>
                  <Bar dataKey="resolved" fill="oklch(0.7 0.17 155)" radius={[6,6,0,0]}/>
                  <Bar dataKey="pending" fill="oklch(0.78 0.16 75)" radius={[6,6,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card className="mt-6">
          <div className="font-semibold">Area heatmap (last 30 days)</div>
          <div className="mt-4 overflow-x-auto">
            <div className="min-w-[600px] grid grid-cols-30 gap-1" style={{ gridTemplateColumns: "repeat(30, minmax(0, 1fr))" }}>
              {Array.from({ length: 30 * 7 }).map((_, i) => {
                const v = Math.random();
                const opacity = 0.15 + v * 0.85;
                return <div key={i} className="aspect-square rounded" style={{ background: `oklch(0.62 0.19 258 / ${opacity})` }}/>;
              })}
            </div>
          </div>
          <div className="mt-4 grid md:grid-cols-4 gap-3">
            {areaHealth.map(a => (
              <div key={a.area} className="rounded-xl border p-3">
                <div className="text-sm font-semibold">{a.area}</div>
                <div className="text-xs text-muted-foreground mt-1">Health index</div>
                <div className="text-2xl font-bold gradient-text">{Math.round((a.road+a.clean+a.water+a.light+a.drain+a.safety)/6)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
