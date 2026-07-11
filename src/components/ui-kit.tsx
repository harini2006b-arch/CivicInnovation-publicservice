import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className, hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn("rounded-2xl bg-card border shadow-soft p-5", className)}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({
  label, value, delta, icon, gradient,
}: { label: string; value: string | number; delta?: string; icon: ReactNode; gradient?: string }) {
  return (
    <Card className="relative overflow-hidden">
      <div className={cn("absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl", gradient ?? "bg-primary")} />
      <div className="flex items-start justify-between relative">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {delta && <p className="text-xs mt-1 text-success">{delta}</p>}
        </div>
        <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center">{icon}</div>
      </div>
    </Card>
  );
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "success" | "warning" | "danger" | "info" }) {
  const map: Record<string, string> = {
    default: "bg-muted text-muted-foreground",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-[oklch(0.5_0.16_75)]",
    danger: "bg-danger/15 text-danger",
    info: "bg-info/15 text-info",
  };
  return <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium", map[tone])}>{children}</span>;
}

export function Button({ children, variant = "primary", size = "md", className, ...props }: any) {
  const variants: Record<string, string> = {
    primary: "bg-foreground text-background hover:opacity-90",
    hero: "bg-hero-gradient text-white shadow-glow hover:opacity-95",
    outline: "border border-border bg-transparent hover:bg-muted",
    ghost: "hover:bg-muted",
    danger: "bg-destructive text-destructive-foreground hover:opacity-90",
  };
  const sizes: Record<string, string> = { sm: "h-9 px-3 text-sm", md: "h-10 px-5 text-sm", lg: "h-12 px-6" };
  return (
    <motion.button whileTap={{ scale: 0.97 }} className={cn("inline-flex items-center justify-center gap-2 rounded-xl font-medium transition", variants[variant], sizes[size], className)} {...props}>
      {children}
    </motion.button>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Progress({ value, tone = "primary" }: { value: number; tone?: string }) {
  const toneMap: Record<string, string> = { primary: "bg-primary", success: "bg-success", warning: "bg-warning", danger: "bg-danger" };
  return (
    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 1, ease: "easeOut" }} className={cn("h-full rounded-full", toneMap[tone] ?? tone)} />
    </div>
  );
}
