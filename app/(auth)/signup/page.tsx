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
import Navbar from "@/components/navbar";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Developer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="from-background via-background to-secondary/20 relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-black">
      {/* Navbar */}
      <Navbar className="absolute top-0 left-0 z-20 w-full bg-transparent" />

      {/* Checkered Grid Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:6rem_4rem]" />

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="gradient-blue-cyan animate-float absolute top-1/3 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
        <div className="gradient-purple-pink animate-float absolute right-1/3 bottom-1/4 h-[300px] w-[300px] -translate-x-1/2 translate-y-1/2 rounded-full opacity-20 blur-3xl" />
      </div>

      {/* Signup Form Container */}
      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="rounded-3xl border-2 border-black bg-purple-300 p-8 shadow-lg">
          <div className="space-y-4 text-center">
            <h1 className="text-gray-825 bg-clip-text text-4xl font-bold md:text-5xl">Welcome!</h1>
            <p className="text-muted-foreground">Create your afterpill account</p>
          </div>

          <form onSubmit={handleSignup} className="mt-4 space-y-4">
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
              className="mx-auto flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-black bg-purple-600 px-6 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-700"
            >
              {loading ? (
                "Loading..."
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => router.push("/login")}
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
