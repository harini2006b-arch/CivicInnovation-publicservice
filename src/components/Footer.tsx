import { Link } from "@tanstack/react-router";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-hero-gradient grid place-items-center">
              <span className="text-white font-bold">C</span>
            </div>
            <span className="font-bold text-lg">CivicHero <span className="gradient-text">AI</span></span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Empowering citizens to build cleaner, smarter, safer cities with AI-driven civic reporting.
          </p>
          <div className="flex gap-2 mt-4">
            {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
              <button key={i} className="w-9 h-9 rounded-lg grid place-items-center bg-background hover:bg-primary hover:text-primary-foreground transition shadow-soft" aria-label="social">
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
        {[
          { title: "Product", links: ["Features", "How it works", "Pricing", "Roadmap"] },
          { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
          { title: "Resources", links: ["Docs", "API", "Guides", "Support"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold mb-3 text-sm">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l}><Link to="/" className="text-sm text-muted-foreground hover:text-foreground">{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 CivicHero AI. Building smarter cities together.</span>
          <div className="flex gap-4">
            <Link to="/">Privacy</Link><Link to="/">Terms</Link><Link to="/">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
