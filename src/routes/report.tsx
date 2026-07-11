import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Badge, Button, Card, PageHeader, Progress } from "@/components/ui-kit";
import { Camera, Upload, Image as ImageIcon, MapPin, Sparkles, CheckCircle2, X, Zap } from "lucide-react";

export const Route = createFileRoute("/report")({
  component: Report,
  head: () => ({ meta: [{ title: "Report an Issue — CivicHero AI" }] }),
});

const stagePhotos = [
  "https://images.unsplash.com/photo-1516575334481-f85287c2c82d?w=800",
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800",
  "https://images.unsplash.com/photo-1583912267550-d44c9c3f9d3d?w=800",
];

function Report() {
  const [stage, setStage] = useState<"upload"|"analyzing"|"result"|"submitted">("upload");
  const [photo, setPhoto] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const startAnalysis = (src: string) => {
    setPhoto(src);
    setStage("analyzing");
    setProgress(0);
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); setStage("result"); return 100; }
        return p + 5;
      });
    }, 60);
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="Report an issue" subtitle="Snap a photo — our AI does the rest." />

        <AnimatePresence mode="wait">
        {stage === "upload" && (
          <motion.div key="up" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Card className="p-8">
              <div className="border-2 border-dashed rounded-2xl p-10 text-center bg-mesh">
                <div className="w-16 h-16 rounded-2xl bg-hero-gradient text-white grid place-items-center mx-auto shadow-glow"><Upload size={26}/></div>
                <h3 className="mt-5 text-xl font-bold">Drop a photo or take one now</h3>
                <p className="text-sm text-muted-foreground mt-1">JPG, PNG up to 20MB · GPS auto-detected</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button variant="hero" onClick={() => startAnalysis(stagePhotos[0])}><Camera size={16}/> Take photo</Button>
                  <Button variant="outline" onClick={() => startAnalysis(stagePhotos[1])}><Upload size={16}/> Upload file</Button>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-medium mb-3">Or pick a sample</div>
                <div className="grid grid-cols-3 gap-3">
                  {stagePhotos.map((p) => (
                    <button key={p} onClick={() => startAnalysis(p)} className="relative aspect-video rounded-xl overflow-hidden group">
                      <img src={p} className="w-full h-full object-cover group-hover:scale-105 transition" alt="sample"/>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 grid place-items-center transition">
                        <ImageIcon className="opacity-0 group-hover:opacity-100 text-white transition" size={22}/>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {stage === "analyzing" && photo && (
          <motion.div key="an" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Card>
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <img src={photo} className="w-full h-full object-cover" alt="preview"/>
                  <motion.div initial={{ y: "-100%" }} animate={{ y: "100%" }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="absolute inset-x-0 h-1 bg-gradient-to-b from-primary to-transparent shadow-glow"/>
                  <div className="absolute top-3 left-3 glass px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary animate-pulse"/> Analyzing</div>
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"><Sparkles size={14}/> OpenCV Vision Model v4</div>
                  <h3 className="text-2xl font-bold mt-3">Running AI analysis…</h3>
                  <p className="text-sm text-muted-foreground mt-1">Detecting objects, severity, and department routing.</p>
                  <div className="mt-5">
                    <Progress value={progress}/>
                    <div className="text-xs text-muted-foreground mt-2">{progress}% complete</div>
                  </div>
                  <ul className="mt-6 space-y-2 text-sm">
                    {["Object detection", "Severity scoring", "Department routing", "GPS + area matching"].map((s, i) => (
                      <li key={s} className="flex items-center gap-2">
                        <CheckCircle2 size={16} className={progress > (i+1)*20 ? "text-success" : "text-muted-foreground"} />
                        <span className={progress > (i+1)*20 ? "" : "text-muted-foreground"}>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {stage === "result" && photo && (
          <motion.div key="rs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid md:grid-cols-2 gap-5">
              <Card className="p-3">
                <img src={photo} className="w-full aspect-square object-cover rounded-xl" alt="preview"/>
              </Card>
              <Card>
                <Badge tone="success">97% confidence</Badge>
                <h2 className="text-3xl font-bold mt-3">Pothole</h2>
                <p className="text-sm text-muted-foreground mt-1">Detected on asphalt surface, likely water-damaged.</p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    { l: "Severity", v: "High", tone: "danger" },
                    { l: "Priority", v: "P1", tone: "danger" },
                    { l: "Department", v: "Road Maintenance", tone: "info" },
                    { l: "ETA", v: "2 days", tone: "success" },
                  ].map((m: any) => (
                    <div key={m.l} className="rounded-xl border p-3">
                      <div className="text-xs text-muted-foreground">{m.l}</div>
                      <div className="text-sm font-semibold mt-1">{m.v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border p-3 flex items-start gap-3 bg-warning/5">
                  <Zap size={18} className="text-warning shrink-0 mt-0.5"/>
                  <div className="text-sm">
                    <b>12 similar reports nearby.</b>
                    <div className="text-muted-foreground text-xs mt-0.5">Yours will be linked to boost priority.</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-primary"/> <span>MG Road, Block 4 · Pune 411001</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="hero" onClick={() => setStage("submitted")}>Submit report</Button>
                  <Button variant="outline" onClick={() => setStage("upload")}><X size={16}/> Try another</Button>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {stage === "submitted" && (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="text-center p-12">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-success/15 text-success grid place-items-center mx-auto">
                <CheckCircle2 size={40}/>
              </motion.div>
              <h2 className="text-3xl font-bold mt-5">Report submitted!</h2>
              <p className="text-muted-foreground mt-2">Your report <b>CIV-1042</b> is assigned to Road Maintenance.</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary/10 text-primary px-4 py-2 text-sm">
                <Sparkles size={16}/> You earned +50 XP
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <Button variant="hero" onClick={() => setStage("upload")}>Report another</Button>
                <Button variant="outline" onClick={() => (location.href = "/dashboard")}>Back to dashboard</Button>
              </div>
            </Card>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}
