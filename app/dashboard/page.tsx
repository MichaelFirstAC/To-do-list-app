import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, ListTodo, Sparkles } from "lucide-react";

import { getSession } from "@/lib/auth";
import { formatShortDate } from "@/lib/format-date";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const todos = await prisma.todo.findMany({
    where: { userId: session.id },
    orderBy: [{ completed: "asc" }, { updatedAt: "desc" }],
  });

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const active = total - completed;
  const recentTodo = todos[0];
  const name = session.name?.trim() || session.email || "there";

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden border-border/70 bg-slate-950 text-white shadow-[0_30px_90px_-55px_rgba(15,23,42,0.9)]">
          <CardContent className="relative p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.28),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.2),transparent_28%),linear-gradient(145deg,rgba(15,23,42,0.96),rgba(10,15,27,0.94))]" />
            <div className="relative space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.32em] text-white/70 backdrop-blur">
                <Sparkles className="size-3.5" />
                Overview
              </div>

              <div className="max-w-2xl space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  Welcome back, {name}
                </h1>
                <p className="max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                  Your dashboard keeps the next action obvious: check progress, open your list,
                  and move the right task forward.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-slate-950 hover:bg-white/90">
                  <Link href="/dashboard/todos">
                    Open task board
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white/15 bg-white/6 text-white hover:bg-white/12 hover:text-white">
                  <Link href="/docs">View API docs</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <MetricCard icon={ListTodo} label="Total tasks" value={`${total}`} detail="All items in your queue" />
          <MetricCard icon={CheckCircle2} label="Completed" value={`${completed}`} detail="Tasks already wrapped up" />
          <MetricCard icon={Clock3} label="Active" value={`${active}`} detail="Still waiting on action" />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xl">Continue where you left off</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            {recentTodo ? (
              <div className="rounded-3xl border border-border/70 bg-muted/30 p-4">
                <p className="font-medium text-foreground">{recentTodo.title}</p>
                {recentTodo.description ? (
                  <p className="mt-1 line-clamp-2">{recentTodo.description}</p>
                ) : (
                  <p className="mt-1">No description was added.</p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-background px-3 py-1 text-foreground">
                    {recentTodo.completed ? "Completed" : "In progress"}
                  </span>
                  <span className="rounded-full bg-background px-3 py-1 text-foreground">
                    Updated {formatShortDate(recentTodo.updatedAt)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-border/70 bg-muted/20 p-4 text-foreground">
                No tasks yet. Open the task board and add your first item.
              </div>
            )}
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/todos">
                Go to My Todo List
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xl">Today&apos;s signal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <SignalRow label="Focus" value="Keep the active list short." />
            <SignalRow label="Cadence" value="Complete one item before adding another." />
            <SignalRow label="State" value="Everything syncs through your database." />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
      <CardContent className="space-y-3 p-6">
        <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-muted text-foreground">
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        </div>
        <p className="text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

function SignalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-muted/30 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm leading-6 text-foreground">{value}</p>
    </div>
  );
}