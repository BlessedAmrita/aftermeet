"use client";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { signUp, listenToAuthChanges } from "@/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Developer");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = listenToAuthChanges((user) => {
      if (user) router.push("/dashboard");
    });
    return () => unsubscribe();
  }, [router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signUp(email, password, name, role);
      Cookies.set("authToken", "true", { expires: 7 });
      toast.success("Account created! Welcome aboard!");
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="from-background via-background to-secondary/20 relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br p-4">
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
            <p className="text-muted-foreground">Create your account</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-background/50 border-input text-foreground w-full rounded-lg border px-3 py-2"
              >
                <option value="Developer">Developer</option>
                <option value="Designer">Designer</option>
                <option value="Product Manager">Product Manager</option>
                <option value="Marketing">Marketing</option>
                <option value="Other">Other</option>
              </select>
            </div>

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
              onClick={handleSignup}
              className="bg-primary hover:bg-primary/90 text-primary-foreground group w-full"
            >
              {loading ? (
                "Loading..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </Button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => router.push("/auth/login")}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              Already have an account? Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
