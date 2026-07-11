import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bell, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/lib/theme";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/report", label: "Report" },
  { to: "/map", label: "City Map" },
  { to: "/analytics", label: "Analytics" },
  { to: "/leaderboard", label: "Rewards" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 inset-x-0 z-50 glass shadow-soft"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-hero-gradient grid place-items-center shadow-glow">
            <span className="text-white font-bold">C</span>
          </div>
          <span className="font-bold text-lg tracking-tight">CivicHero <span className="gradient-text">AI</span></span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => {
            const active = path === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3 py-2 text-sm rounded-lg transition-colors ${active ? "text-primary" : "text-foreground/70 hover:text-foreground"}`}
              >
                {l.label}
                {active && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute inset-0 rounded-lg bg-primary/10 -z-0"
                  />
                )}
                <span className="relative z-10">{null}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden sm:grid place-items-center h-9 w-9 rounded-lg hover:bg-muted transition" aria-label="Search">
            <Search size={18} />
          </button>
          <Link to="/notifications" className="relative grid place-items-center h-9 w-9 rounded-lg hover:bg-muted transition" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger animate-pulse" />
          </Link>
          <button onClick={toggle} className="grid place-items-center h-9 w-9 rounded-lg hover:bg-muted transition" aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/login" className="hidden sm:inline-flex items-center h-9 px-4 rounded-lg text-sm font-medium bg-foreground text-background hover:opacity-90 transition">
            Sign in
          </Link>
          <button onClick={() => setOpen(!open)} className="lg:hidden grid place-items-center h-9 w-9 rounded-lg hover:bg-muted" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="lg:hidden border-t bg-background/95 backdrop-blur"
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm hover:bg-muted">
                {l.label}
              </Link>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="mt-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground text-center">
              Sign in
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
