import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footerLabel: string;
  footerHref: string;
  footerLinkLabel: string;
  footerActionLabel: string;
};

const highlights = [
  "Fast sign-in with Firebase or email",
  "Prisma-backed task storage",
  "A calmer layout with sharper focus",
];

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footerLabel,
  footerHref,
  footerLinkLabel,
  footerActionLabel,
}: AuthShellProps) {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-slate-950 px-6 py-8 text-white shadow-[0_30px_90px_-50px_rgba(15,23,42,0.95)] sm:px-8 sm:py-10 lg:min-h-[42rem] lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.3),transparent_30%),radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.28),transparent_28%),linear-gradient(145deg,rgba(15,23,42,0.96),rgba(10,15,27,0.9))]" />
          <div className="absolute inset-y-0 right-0 w-72 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent)] blur-3xl" />

          <div className="relative flex h-full flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.28em] text-white/75 backdrop-blur">
                <Sparkles className="size-3.5" />
                TaskForge
              </div>

              <div className="max-w-xl space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.32em] text-white/55">
                  {eyebrow}
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  {title}
                </h1>
                <p className="max-w-lg text-base leading-7 text-white/75 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <StatCard label="Flow" value="Zero clutter" />
                <StatCard label="Stack" value="Firebase + Prisma" />
                <StatCard label="Mood" value="Focused" />
              </div>
            </div>

            <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-3">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <CheckCircle2 className="mt-0.5 size-4 text-emerald-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">Workspace snapshot</p>
                <div className="mt-3 space-y-3 text-sm text-white/80">
                  <div className="flex items-center justify-between gap-3">
                    <span>Tasks queued</span>
                    <span className="font-medium text-white">Today, ready to go</span>
                  </div>
                  <Separator className="bg-white/10" />
                  <div className="flex items-center justify-between gap-3">
                    <span>Auth</span>
                    <span className="font-medium text-white">Google or email</span>
                  </div>
                  <Separator className="bg-white/10" />
                  <div className="flex items-center justify-between gap-3">
                    <span>Navigation</span>
                    <span className="font-medium text-white">Dashboard-first</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Card className="border-border/70 bg-background/85 shadow-[0_30px_90px_-55px_rgba(15,23,42,0.5)] backdrop-blur-xl">
          <CardContent className="p-6 sm:p-8">
            <div className="mb-8 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">
                {footerLabel}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground">
                Access your workspace
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>

            <div>{children}</div>

            <div className="mt-8 rounded-3xl border border-border/70 bg-muted/30 p-4 text-sm text-muted-foreground">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-foreground">{footerLinkLabel}</p>
                  <p>{footerLabel}</p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={footerHref}>
                    {footerActionLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">{label}</p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
  );
}