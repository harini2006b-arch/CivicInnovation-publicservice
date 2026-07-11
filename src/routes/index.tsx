import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { Button, Card } from "@/components/ui-kit";
import {
  Camera, MapPin, Zap, Shield, Users, TrendingUp, Award, CheckCircle2,
  Building2, Sparkles, ArrowRight, Star, Quote,
} from "lucide-react";
import { stats } from "@/lib/dummyData";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <AppShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-70 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 relative">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium">
                <Sparkles size={14} className="text-primary" /> AI-powered civic intelligence
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                Report a civic issue in{" "}
                <span className="gradient-text">one snap.</span>
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-xl">
                CivicHero AI detects potholes, garbage, streetlights, water leaks and more from a single photo — then routes it to the right department automatically.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/report"><Button variant="hero" size="lg">Report an issue <ArrowRight size={16} /></Button></Link>
                <Link to="/dashboard"><Button variant="outline" size="lg">View dashboard</Button></Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=hero${i}`} className="w-9 h-9 rounded-full border-2 border-background bg-card" alt="citizen" />
                  ))}
                </div>
                <span><b className="text-foreground">84,921+</b> citizens • <span className="text-warning">★ 4.9</span> rating</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                <div className="absolute inset-0 bg-hero-gradient rounded-[2.5rem] rotate-3 opacity-20 blur-2xl" />
                <div className="relative h-full rounded-[2.5rem] overflow-hidden shadow-glow glass p-3">
                  <div className="h-full rounded-[2rem] bg-gradient-to-br from-primary/10 to-brand-2/10 relative overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1516575334481-f85287c2c82d?w=800" className="w-full h-2/3 object-cover" alt="Pothole detection" />
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <span className="glass px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger animate-pulse" /> Analyzing…</span>
                      <span className="glass px-3 py-1.5 rounded-full text-xs font-medium">97% match</span>
                    </div>
                    <div className="p-5">
                      <div className="text-xs text-muted-foreground">Detected</div>
                      <div className="text-2xl font-bold">Pothole</div>
                      <div className="mt-3 space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-muted-foreground">Department</span><b>Road Maintenance</b></div>
                        <div className="flex justify-between"><span className="text-muted-foreground">Severity</span><b className="text-danger">High</b></div>
                        <div className="flex justify-between"><span className="text-muted-foreground">ETA</span><b>2 days</b></div>
                      </div>
                    </div>
                  </div>
                </div>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-4 top-1/3 glass rounded-2xl p-3 shadow-soft flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-success/15 text-success grid place-items-center"><CheckCircle2 size={18}/></div>
                  <div><div className="text-xs font-medium">Verified</div><div className="text-xs text-muted-foreground">by 12 citizens</div></div>
                </motion.div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -right-4 bottom-1/4 glass rounded-2xl p-3 shadow-soft flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-primary/15 text-primary grid place-items-center"><MapPin size={18}/></div>
                  <div><div className="text-xs font-medium">GPS locked</div><div className="text-xs text-muted-foreground">MG Road</div></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Reports filed", value: stats.totalReports.toLocaleString() },
            { label: "Issues resolved", value: stats.resolved.toLocaleString() },
            { label: "Active citizens", value: stats.citizens.toLocaleString() },
            { label: "Field workers", value: stats.workers.toLocaleString() },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Card className="text-center">
                <div className="text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">How it works</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Four steps. Zero paperwork.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-4 gap-5">
          {[
            { icon: Camera, title: "Snap", desc: "Capture the civic issue in one photo from anywhere." },
            { icon: Zap, title: "AI detects", desc: "Our vision model identifies the issue with 97% accuracy." },
            { icon: Building2, title: "Auto-route", desc: "Instantly assigned to the correct city department." },
            { icon: CheckCircle2, title: "Track & verify", desc: "Live status, community verification, before/after proof." },
          ].map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="h-full">
                <div className="h-11 w-11 rounded-xl bg-hero-gradient text-white grid place-items-center shadow-glow"><s.icon size={20}/></div>
                <div className="text-xs mt-4 text-muted-foreground">Step {i+1}</div>
                <div className="text-lg font-semibold mt-1">{s.title}</div>
                <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-5">
          {[
            { icon: Zap, title: "OpenCV AI detection", desc: "Real-time image analysis identifies issue type, severity and priority." },
            { icon: MapPin, title: "Live city map", desc: "Interactive heatmap of every reported and resolved issue near you." },
            { icon: Users, title: "Community verification", desc: "Nearby citizens confirm reports and boost their priority." },
            { icon: Building2, title: "Smart department routing", desc: "Automatic assignment to Roads, Water, Sanitation, Electricity & more." },
            { icon: Award, title: "Gamified rewards", desc: "Earn XP, badges and rank up on the community leaderboard." },
            { icon: Shield, title: "Emergency alerts", desc: "Flood, gas leak and infrastructure alerts pushed instantly." },
          ].map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <Card className="h-full">
                <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center"><f.icon size={20}/></div>
                <div className="text-lg font-semibold mt-4">{f.title}</div>
                <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BENEFITS SPLIT */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-6">
        {[
          {
            tag: "For citizens", title: "Your city, on your side.", color: "bg-primary/10 text-primary",
            items: ["1-tap reporting from anywhere", "Live status updates & notifications", "Earn XP and badges for contributions", "Voice + multilingual support"],
          },
          {
            tag: "For governments", title: "Data-driven city operations.", color: "bg-brand-2/15 text-info",
            items: ["Real-time analytics & heatmaps", "Automated department routing", "Worker performance dashboards", "AI-based risk prediction & prevention"],
          },
        ].map((b) => (
          <Card key={b.title} className="relative overflow-hidden">
            <div className="absolute inset-0 bg-mesh opacity-30" />
            <div className="relative">
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${b.color}`}>{b.tag}</span>
              <h3 className="text-2xl font-bold mt-3">{b.title}</h3>
              <ul className="mt-5 space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={18} className="text-success shrink-0 mt-0.5" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Loved by citizens & city officials</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { name: "Aditi Sharma", role: "Resident, MG Road", quote: "Reported a broken streetlight — fixed in 36 hours. Never thought civic reporting could be this easy." },
            { name: "Vikram Rao", role: "Municipal Officer", quote: "The AI routing cut our triage time by 70%. Our team finally focuses on repairs, not paperwork." },
            { name: "Meera Nair", role: "Community Volunteer", quote: "The leaderboard makes it fun. My neighborhood is cleaner and safer because of CivicHero." },
          ].map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="h-full">
                <Quote size={22} className="text-primary" />
                <p className="mt-3 text-sm leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} className="w-10 h-10 rounded-full bg-muted" alt={t.name}/>
                  <div><div className="text-sm font-semibold">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
                  <div className="ml-auto flex text-warning">{[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor"/>)}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SMART CITY VISION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Card className="p-8 md:p-12 bg-hero-gradient text-white overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex px-3 py-1 rounded-full text-xs bg-white/15 backdrop-blur">Smart City Vision 2030</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold">Cleaner. Faster. Smarter cities powered by every citizen.</h2>
              <p className="mt-4 text-white/85 max-w-xl">Join millions building the civic infrastructure of the future — one report at a time.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/signup"><Button className="bg-white text-primary hover:bg-white/90">Get started free</Button></Link>
                <Link to="/analytics"><Button variant="outline" className="border-white/40 text-white hover:bg-white/10">See analytics</Button></Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { v: "97%", l: "AI accuracy" },
                { v: "36h", l: "Avg. resolve" },
                { v: "24×7", l: "Uptime" },
                { v: "142", l: "Cities live" },
                { v: "7", l: "Departments" },
                { v: "12M+", l: "Data points" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold">{s.v}</div>
                  <div className="text-xs text-white/80 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
