import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Button } from "@/components/ui-kit";
import { Mail } from "lucide-react";

export const Route = createFileRoute("/forgot")({ component: Forgot });

function Forgot() {
  return (
    <div className="min-h-dvh grid place-items-center p-6 bg-mesh">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md glass rounded-3xl shadow-glow p-8">
        <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary grid place-items-center"><Mail size={24}/></div>
        <h1 className="text-2xl font-bold mt-5">Reset your password</h1>
        <p className="text-sm text-muted-foreground mt-1">Enter your email and we'll send you a secure reset link.</p>
        <label className="text-sm font-medium mt-6 block">Email</label>
        <input type="email" placeholder="you@example.com" className="mt-1 w-full h-11 px-3 rounded-xl border bg-card text-sm outline-none focus:ring-2 ring-ring/40" />
        <Button variant="hero" size="lg" className="w-full mt-5">Send reset link</Button>
        <p className="mt-6 text-sm text-center text-muted-foreground">Back to <Link to="/login" className="text-primary hover:underline">sign in</Link></p>
      </motion.div>
    </div>
  );
}
