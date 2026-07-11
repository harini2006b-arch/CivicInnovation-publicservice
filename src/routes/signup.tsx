import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui-kit";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/signup")({ component: Signup });

function Signup() {
  const [step, setStep] = useState(1);
  const nav = useNavigate();
  return (
    <div className="min-h-dvh grid place-items-center p-6 bg-mesh">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg glass rounded-3xl shadow-glow p-8">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-hero-gradient grid place-items-center text-white font-bold">C</div>
          <span className="font-bold text-lg">CivicHero AI</span>
        </Link>

        <div className="flex items-center gap-2 mb-6">
          {[1,2,3].map((n) => (
            <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        {step === 1 && (
          <div>
            <h1 className="text-2xl font-bold">Create your account</h1>
            <p className="text-sm text-muted-foreground mt-1">Join 84,000+ citizens making a difference.</p>
            <div className="mt-6 grid gap-4">
              <Field label="Full name" placeholder="Aditi Sharma" />
              <Field label="Email" placeholder="you@example.com" type="email" />
              <Field label="Password" placeholder="At least 8 characters" type="password" />
            </div>
            <Button variant="hero" size="lg" className="w-full mt-6" onClick={() => setStep(2)}>Continue <ArrowRight size={16}/></Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-2xl font-bold">Verify your phone</h1>
            <p className="text-sm text-muted-foreground mt-1">We sent a 6-digit OTP to +91 •••• 8421.</p>
            <div className="mt-6 flex justify-between gap-2">
              {[1,2,3,4,5,6].map((i) => (
                <input key={i} maxLength={1} defaultValue={i <= 4 ? String(i) : ""} className="w-12 h-14 text-center text-lg font-bold rounded-xl border bg-card outline-none focus:ring-2 ring-ring/40" />
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Didn't receive? <button className="text-primary hover:underline">Resend in 32s</button></p>
            <Button variant="hero" size="lg" className="w-full mt-6" onClick={() => setStep(3)}>Verify <ArrowRight size={16}/></Button>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="w-16 h-16 rounded-2xl bg-success/15 text-success grid place-items-center mx-auto"><Check size={32}/></div>
            <h1 className="text-2xl font-bold text-center mt-4">You're all set!</h1>
            <p className="text-sm text-muted-foreground text-center mt-1">Welcome to CivicHero AI, Aditi.</p>
            <div className="mt-6 grid gap-3">
              <Field label="Home area" placeholder="MG Road, Pune" />
              <Field label="Preferred language" placeholder="English" />
            </div>
            <Button variant="hero" size="lg" className="w-full mt-6" onClick={() => nav({ to: "/dashboard" })}>Enter dashboard <ArrowRight size={16}/></Button>
          </div>
        )}

        <p className="mt-6 text-xs text-center text-muted-foreground">Have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link></p>
      </motion.div>
    </div>
  );
}

function Field({ label, ...props }: any) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input {...props} className="mt-1 w-full h-11 px-3 rounded-xl border bg-card text-sm outline-none focus:ring-2 ring-ring/40" />
    </label>
  );
}
