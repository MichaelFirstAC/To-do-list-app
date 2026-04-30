"use client";

/**
 * API docs are rendered in an iframe so Swagger UI runs outside the React tree.
 * This avoids UNSAFE_componentWillReceiveProps warnings from swagger-ui-react.
 */
export default function ApiDocsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 rounded-[2rem] border border-border/70 bg-background/85 p-6 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">API docs</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance">A clean launchpad for the OpenAPI explorer.</h1>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Swagger UI runs in its own frame so the docs stay isolated while the rest of the app keeps its polished shell.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <DocStat label="Mode" value="Interactive" />
          <DocStat label="Boundary" value="Sandboxed iframe" />
          <DocStat label="Use case" value="Explore routes quickly" />
        </div>
      </section>

      <div className="min-h-[calc(100vh-22rem)] overflow-hidden rounded-[2rem] border border-border/70 bg-background/90 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)]">
        <iframe
          src="/docs/swagger-ui"
          title="API Documentation"
          className="h-[calc(100vh-22rem)] w-full border-0"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </main>
  );
}

function DocStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.75rem] border border-border/70 bg-background/85 p-5 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}