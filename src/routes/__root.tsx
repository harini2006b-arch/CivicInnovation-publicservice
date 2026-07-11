import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/lib/theme";
import { Button } from "@/components/ui-kit";

function NotFoundComponent() {
  return (
    <div className="min-h-dvh grid place-items-center bg-mesh px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold gradient-text">404</div>
        <h2 className="mt-3 text-2xl font-bold">Page not found</h2>
        <p className="mt-2 text-muted-foreground">The route you're looking for has moved or doesn't exist.</p>
        <a href="/" className="inline-flex mt-6 h-11 px-6 items-center rounded-xl bg-hero-gradient text-white font-medium shadow-glow">Back home</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="min-h-dvh grid place-items-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">This page didn't load properly.</p>
        <div className="mt-6 flex justify-center gap-2">
          <Button onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
          <Button variant="outline" onClick={() => (location.href = "/")}>Go home</Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CivicHero AI — Smart Civic Issue Reporting" },
      { name: "description", content: "AI-powered civic issue reporting platform. Detect potholes, garbage, streetlights & more with a photo. Get faster fixes." },
      { property: "og:title", content: "CivicHero AI — Smart Civic Issue Reporting" },
      { property: "og:description", content: "Report civic issues with a snap. AI detects, routes to the right department, and tracks resolution." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
