import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/logout-button";
import { Button } from "@/components/ui/button";
import { BookOpenText, LayoutDashboard, ListTodo, Sparkles } from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const displayName = session.name?.trim() || session.email;
  const initial = (session.name?.trim()?.[0] ?? session.email?.[0] ?? "?").toUpperCase();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <header className="sticky top-0 z-20 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-foreground text-sm font-semibold text-background shadow-lg shadow-foreground/10">
                TF
              </div>
              <div>
                <p className="text-base font-semibold leading-none">TaskForge</p>
                <p className="text-xs text-muted-foreground">Your task command center</p>
              </div>
            </Link>

            <div className="flex items-center gap-3 lg:hidden">
              {session.image ? (
                <Image
                  src={session.image}
                  alt={displayName}
                  className="size-10 rounded-full object-cover ring-2 ring-border"
                  width={40}
                  height={40}
                />
              ) : (
                <div
                  className="flex size-10 items-center justify-center rounded-full bg-muted text-sm font-medium text-foreground ring-2 ring-border"
                  aria-hidden
                >
                  {initial}
                </div>
              )}
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard">
                <LayoutDashboard className="size-4" />
                Overview
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/todos">
                <ListTodo className="size-4" />
                Tasks
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/docs">
                <BookOpenText className="size-4" />
                Docs
              </Link>
            </Button>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center gap-3 rounded-full border border-border/70 bg-muted/30 px-4 py-2">
              {session.image ? (
                <Image
                  src={session.image}
                  alt={displayName}
                  className="size-9 rounded-full object-cover"
                  width={36}
                  height={36}
                />
              ) : (
                <div
                  className="flex size-9 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background"
                  aria-hidden
                >
                  {initial}
                </div>
              )}
              <div className="leading-tight">
                <p className="text-sm font-medium">{displayName}</p>
                <p className="text-xs text-muted-foreground">Signed in</p>
              </div>
            </div>
            <LogoutButton />
          </div>

          <div className="flex items-center justify-between gap-3 lg:hidden">
            <div className="flex items-center gap-2 rounded-full border border-border/70 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              <Sparkles className="size-3.5" />
              Dashboard ready
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
    </div>
  );
}