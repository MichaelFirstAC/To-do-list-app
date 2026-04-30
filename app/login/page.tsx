"use client";

import { useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const createFirebaseSession = async (idToken: string) => {
    const res = await fetch("/api/auth/firebase", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error ?? "Failed to create session");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await toast.promise(
        (async () => {
          const provider = new GoogleAuthProvider();
          const result = await signInWithPopup(auth, provider);
          const idToken = await result.user.getIdToken();
          await createFirebaseSession(idToken);
          router.push("/dashboard");
          router.refresh();
        })(),
        {
          loading: "Signing you in...",
          success: "Login successful",
          error: (err) => (err instanceof Error ? err.message : "Google sign-in failed."),
        }
      );
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const validateEmailPassword = (): string | null => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return "Email is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) return "Please enter a valid email address.";
    if (!password) return "Password is required.";
    return null;
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateEmailPassword();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setLoading(true);

      await toast.promise(
        (async () => {
          const { data, error } = await authClient.signIn.email({
            email: email.trim(),
            password,
            callbackURL: "/dashboard",
          });

          if (error) {
            if (
              error.message?.toLowerCase().includes("invalid credentials") ||
              error.message?.toLowerCase().includes("invalid email or password")
            ) {
              throw new Error("Invalid email or password.");
            }

            if (
              error.message?.toLowerCase().includes("user not found") ||
              error.message?.toLowerCase().includes("user does not exist")
            ) {
              throw new Error("No account found with this email. Please sign up first.");
            }

            throw new Error(error.message ?? "Sign-in failed. Please try again.");
          }

          if (!data) {
            throw new Error("Sign-in failed. Please try again.");
          }

          router.push("/dashboard");
          router.refresh();
        })(),
        {
          loading: "Signing you in...",
          success: "Login successful",
          error: (err) => (err instanceof Error ? err.message : "Something went wrong. Please try again."),
        }
      );
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to your account"
      description="Use your email and password, or continue with Google."
      footerLabel="New to TaskForge?"
      footerHref="/register"
      footerLinkLabel="Sign up"
      footerActionLabel="Create account"
    >
      <div className="space-y-5">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          {loading ? "Processing…" : "Continue with Google"}
        </Button>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">Or</span>
          <Separator className="flex-1" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              autoComplete="current-password"
            />
          </div>
          <Button type="submit" className="w-full font-medium" disabled={loading}>
            {loading ? "Signing in…" : "Sign in with Email"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}