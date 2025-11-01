"use client";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { login, listenToAuthChanges } from "@/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = listenToAuthChanges((user) => {
      if (user) router.push("/dashboard");
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      Cookies.set("authToken", "true", { expires: 7 });
      toast.success("Welcome back!");
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="from-background via-background to-secondary/20 dark relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br p-4">
      <div className="bg-gradient-purple animate-float absolute top-20 left-10 h-72 w-72 rounded-full opacity-20 blur-3xl" />
      <div
        className="bg-gradient-blue animate-float absolute right-10 bottom-20 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ animationDelay: "1s" }}
      />
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-card/80 shadow-elevated border-border/50 space-y-6 rounded-3xl border p-8 backdrop-blur-xl">
          <div className="space-y-2 text-center">
            <h1 className="from-primary via-accent to-primary bg-gradient-to-r bg-clip-text text-3xl font-bold text-transparent">
              The Meeting After-Pill
            </h1>
            <p className="text-muted-foreground">Welcome back!</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-background/50"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              onClick={handleLogin}
              className="bg-primary hover:bg-primary/90 text-primary-foreground group w-full"
            >
              {loading ? (
                "Loading..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </Button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => router.push("/signup")}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              Don’t have an account? Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
