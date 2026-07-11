import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui-kit";
import { issues, type Issue } from "@/lib/dummyData";
import { MapPin, ThumbsUp, MessageSquare, Camera, X, Filter } from "lucide-react";

export const Route = createFileRoute("/map")({
  component: MapPage,
  head: () => ({ meta: [{ title: "City Map — CivicHero AI" }] }),
});

const typeIcons: Record<string, string> = {
  "Pothole": "🕳️", "Garbage Overflow": "🗑️", "Streetlight": "💡", "Water Leakage": "💧",
  "Drain Blockage": "🌊", "Fallen Tree": "🌳", "Traffic Signal": "🚦", "Illegal Dumping": "♻️",
};

function MapPage() {
  const [selected, setSelected] = useState<Issue | null>(issues[0]);
  const [filter, setFilter] = useState<string>("All");

  const filtered = filter === "All" ? issues : issues.filter(i => i.type === filter);

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader
          title="Live city map"
          subtitle="Every civic issue pinned in real time."
          action={
            <div className="flex flex-wrap gap-2">
              {["All","Pothole","Garbage Overflow","Streetlight","Water Leakage"].map(t => (
                <button key={t} onClick={() => setFilter(t)} className={`px-3 h-9 rounded-xl text-xs font-medium border transition ${filter===t?"bg-primary text-primary-foreground border-primary":"bg-card hover:bg-muted"}`}>
                  {t}
                </button>
              ))}
            </div>
          }
        />

        <div className="grid lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 p-0 overflow-hidden">
            <div className="relative h-[600px] bg-mesh">
              {/* Grid overlay */}
              <div className="absolute inset-0" style={{
                backgroundImage: "linear-gradient(oklch(0.6 0.02 260 / 0.15) 1px, transparent 1px), linear-gradient(90deg, oklch(0.6 0.02 260 / 0.15) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}/>

              {/* Pins */}
              {filtered.slice(0, 22).map((i, idx) => {
                const x = 8 + (idx * 37) % 80;
                const y = 10 + (idx * 53) % 78;
                const isSel = selected?.id === i.id;
                return (
                  <motion.button
                    key={i.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    whileHover={{ scale: 1.2, zIndex: 30 }}
                    onClick={() => setSelected(i)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass grid place-items-center text-lg shadow-soft border-2 ${isSel ? "border-primary animate-pulse-ring" : "border-transparent"}`}
                  >
                    {typeIcons[i.type] ?? "📍"}
                  </motion.button>
                );
              })}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 glass rounded-2xl p-3 max-w-xs">
                <div className="text-xs font-semibold mb-2 flex items-center gap-1"><Filter size={12}/> Legend</div>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {Object.entries(typeIcons).slice(0, 6).map(([k,v]) => (
                    <div key={k} className="flex items-center gap-1.5"><span>{v}</span><span className="truncate">{k}</span></div>
                  ))}
                </div>
              </div>

              {/* Zoom */}
              <div className="absolute top-4 right-4 glass rounded-xl overflow-hidden flex flex-col">
                <button className="w-9 h-9 grid place-items-center hover:bg-muted text-lg">+</button>
                <div className="h-px bg-border"/>
                <button className="w-9 h-9 grid place-items-center hover:bg-muted text-lg">−</button>
              </div>
            </div>
          </Card>

          {/* Details panel */}
          {selected && (
            <motion.div key={selected.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <Card>
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <img src={selected.photos[0]} className="w-full h-full object-cover" alt="issue"/>
                  <button onClick={() => setSelected(null)} className="absolute top-2 right-2 w-8 h-8 rounded-full glass grid place-items-center" aria-label="close">
                    <X size={14}/>
                  </button>
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground">{selected.id}</div>
                    <h3 className="font-bold text-lg leading-tight">{selected.type}</h3>
                  </div>
                  <Badge tone={selected.status === "Resolved" ? "success" : selected.status === "In Progress" ? "info" : "warning"}>{selected.status}</Badge>
                </div>
                <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14}/> {selected.location}</div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <Info l="Priority" v={selected.priority}/>
                  <Info l="Department" v={selected.department}/>
                  <Info l="ETA" v={selected.eta}/>
                  <Info l="Confidence" v={`${selected.confidence}%`}/>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <img src={selected.reporterAvatar} className="w-8 h-8 rounded-full bg-muted" alt=""/>
                  <div>
                    <div className="text-sm font-medium">{selected.reporter}</div>
                    <div className="text-xs text-muted-foreground">{selected.date}</div>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <div className="text-xs font-semibold uppercase text-muted-foreground">Timeline</div>
                  {["Reported","Verified","Assigned","In Progress","Resolved"].map((s, i) => {
                    const idx = ["Reported","Verified","Assigned","In Progress","Resolved"].indexOf(selected.status);
                    const done = i <= idx;
                    return (
                      <div key={s} className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full ${done ? "bg-success" : "bg-muted"}`}/>
                        <div className={`text-sm ${done ? "" : "text-muted-foreground"}`}>{s}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1"><ThumbsUp size={14}/> Confirm</Button>
                  <Button variant="outline" size="sm" className="flex-1"><Camera size={14}/> Add photo</Button>
                  <Button variant="outline" size="sm"><MessageSquare size={14}/></Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function Info({ l, v }: { l: string; v: string }) {
  return (
    <div className="rounded-xl border p-2.5">
      <div className="text-xs text-muted-foreground">{l}</div>
      <div className="text-sm font-semibold mt-0.5">{v}</div>
    </div>
  );
}
