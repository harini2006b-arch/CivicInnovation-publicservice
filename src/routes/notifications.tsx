import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Badge, Card, PageHeader } from "@/components/ui-kit";
import { notifications } from "@/lib/dummyData";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
  head: () => ({ meta: [{ title: "Notifications — CivicHero AI" }] }),
});

const extras = [
  { id: 6, type: "info", title: "Department reply on CIV-1019", desc: "Sanitation team has assigned worker Ramesh K.", time: "3 days ago", icon: "💬" },
  { id: 7, type: "success", title: "Streetlight fixed at MG Road", desc: "Before/after photos uploaded.", time: "4 days ago", icon: "💡" },
  { id: 8, type: "info", title: "New city announcement", desc: "Monsoon prep drive scheduled for June.", time: "5 days ago", icon: "📢" },
];

function NotificationsPage() {
  const all = [...notifications, ...extras];
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader title="Notifications" subtitle="Everything happening on your reports." />
        <Card className="p-0 overflow-hidden">
          <div className="divide-y">
            {all.map((n) => (
              <div key={n.id} className="flex gap-3 p-4 hover:bg-muted/50 transition">
                <div className="text-2xl">{n.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium truncate">{n.title}</div>
                    <Badge tone={n.type === "success" ? "success" : n.type === "warning" ? "warning" : "info"}>{n.type}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{n.desc}</div>
                  <div className="text-xs text-muted-foreground mt-1">{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
