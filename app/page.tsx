import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, LayoutDashboard, ShieldCheck, Sparkles } from "lucide-react";

import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default async function HomePage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex items-center justify-between gap-4 rounded-full border border-border/70 bg-background/80 px-4 py-3 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:px-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-foreground text-sm font-semibold text-background shadow-lg shadow-foreground/10">
              TF
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">TaskForge</p>
              <p className="text-xs text-muted-foreground">To-do, but with more signal</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/docs">Docs</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/register">
                Get started
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="overflow-hidden border-border/70 bg-slate-950 text-white shadow-[0_30px_90px_-55px_rgba(15,23,42,0.9)]">
            <CardContent className="relative p-6 sm:p-8 lg:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.28),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.2),transparent_28%),linear-gradient(145deg,rgba(15,23,42,0.96),rgba(10,15,27,0.94))]" />
              <div className="relative space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.32em] text-white/70 backdrop-blur">
                  <Sparkles className="size-3.5" />
                  Clean slate
                </div>

                <div className="max-w-2xl space-y-4">
                  <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    A calmer to-do app with a sharper visual system.
                  </h1>
                  <p className="max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                    TaskForge turns task tracking into a focused workspace: fast auth,
                    crisp navigation, and a dashboard that makes your next move obvious.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-white text-slate-950 hover:bg-white/90">
                    <Link href="/register">
                      Start free
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-white/15 bg-white/6 text-white hover:bg-white/12 hover:text-white">
                    <Link href="/login">Open your workspace</Link>
                  </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <MiniStat label="Focus" value="Built for momentum" />
                  <MiniStat label="Auth" value="Email or Google" />
                  <MiniStat label="Data" value="Prisma + Postgres" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <LayoutDashboard className="size-5 text-foreground" />
                  What you get
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "A dashboard that highlights what matters now",
                  "A task board that separates active and completed work",
                  "Route shells that keep auth, docs, and dashboards consistent",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <ShieldCheck className="size-5 text-foreground" />
                  Polished but practical
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-3xl border border-border/70 bg-muted/30 p-4">
                  <p className="text-sm font-medium text-foreground">Authentication</p>
                  <p className="mt-1 text-sm text-muted-foreground">Google sign-in or email/password, both wired into the same app shell.</p>
                </div>
                <Separator />
                <div className="rounded-3xl border border-border/70 bg-muted/30 p-4">
                  <p className="text-sm font-medium text-foreground">Task storage</p>
                  <p className="mt-1 text-sm text-muted-foreground">Tasks live in your Prisma-backed database, not just in the UI.</p>
                </div>
                <Separator />
                <div className="rounded-3xl border border-border/70 bg-muted/30 p-4">
                  <p className="text-sm font-medium text-foreground">Navigation</p>
                  <p className="mt-1 text-sm text-muted-foreground">Landing, auth, dashboard, tasks, and docs all share the same visual language.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">{label}</p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
  );
}
