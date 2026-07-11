import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui-kit";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const [show, setShow] = useState(false);
  const nav = useNavigate();
  return (
    <div className="min-h-dvh grid md:grid-cols-2">
      <div className="relative hidden md:block bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-40" />
        <div className="relative h-full flex flex-col justify-between p-10 text-white">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur grid place-items-center"><span className="font-bold">C</span></div>
            <span className="font-bold text-lg">CivicHero AI</span>
          </Link>
          <div>
            <h2 className="text-4xl font-bold leading-tight">Welcome back,<br/>Citizen Hero.</h2>
            <p className="mt-4 text-white/85 max-w-md">Every report you file helps build a smarter, cleaner city for millions.</p>
            <div className="mt-8 flex gap-3">
              {[
                { v: "12,847", l: "reports" },
                { v: "9,612", l: "resolved" },
                { v: "78/100", l: "city score" },
              ].map(s => (
                <div key={s.l} className="glass rounded-xl px-4 py-3">
                  <div className="text-xl font-bold">{s.v}</div>
                  <div className="text-xs text-white/80">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <span className="text-xs text-white/70">© CivicHero AI 2026</span>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <motion.form initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          onSubmit={(e) => { e.preventDefault(); nav({ to: "/dashboard" }); }}
          className="w-full max-w-md">
          <Link to="/" className="md:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-hero-gradient grid place-items-center text-white font-bold">C</div>
            <span className="font-bold text-lg">CivicHero AI</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground mt-2">Continue building a better city.</p>

          <div className="mt-6 flex gap-3">
            <Button variant="outline" className="flex-1" type="button"><Github size={16}/> GitHub</Button>
            <Button variant="outline" className="flex-1" type="button">Google</Button>
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> or continue with email <div className="flex-1 h-px bg-border" />
          </div>

          <label className="text-sm font-medium">Email</label>
          <div className="mt-1 flex items-center rounded-xl border bg-card focus-within:ring-2 ring-ring/40">
            <Mail size={16} className="ml-3 text-muted-foreground"/>
            <input type="email" defaultValue="citizen@civichero.ai" className="w-full bg-transparent px-3 h-11 text-sm outline-none" required />
          </div>

          <label className="text-sm font-medium mt-4 block">Password</label>
          <div className="mt-1 flex items-center rounded-xl border bg-card focus-within:ring-2 ring-ring/40">
            <Lock size={16} className="ml-3 text-muted-foreground"/>
            <input type={show ? "text" : "password"} defaultValue="•••••••••" className="w-full bg-transparent px-3 h-11 text-sm outline-none" required />
            <button type="button" onClick={() => setShow(!show)} className="pr-3 text-muted-foreground" aria-label="toggle password">
              {show ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-primary"/> Remember me</label>
            <Link to="/forgot" className="text-primary hover:underline">Forgot password?</Link>
          </div>

          <Button type="submit" variant="hero" className="w-full mt-6" size="lg">Sign in <ArrowRight size={16}/></Button>

          <p className="mt-6 text-sm text-center text-muted-foreground">
            Don't have an account? <Link to="/signup" className="text-primary hover:underline font-medium">Sign up</Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
