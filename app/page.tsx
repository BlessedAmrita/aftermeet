"use client";

import Navbar from "@/components/navbar";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Onboarding() {
  const router = useRouter();

  return (
    <div className="from-background via-background to-secondary/20 relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br text-black">
      {/* navbar */}
      <Navbar className="absolute top-0 left-0 z-20 w-full bg-transparent" />

      {/* checkered background */}
      <div className="absolute inset-0 -z-10 bg-white bg-[linear-gradient(to_right,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:6rem_4rem]" />

      {/* floating gradient blob */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="gradient-blue-cyan animate-float absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/*hero section */}
      <div id="home1" className="relative z-10 mt-32 mb-24 max-w-xl space-y-8 px-6 text-center">
        <h1 className="text-5xl leading-tight font-bold md:text-6xl">
          Let’s transform your{" "}
          <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            meetings
          </span>{" "}
          and improve your{" "}
          <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            momentum
          </span>
        </h1>

        <p className="text-muted-foreground mx-auto max-w-md text-xl">
          Transform your meeting notes into actionable tasks with AI-powered insights.
        </p>

        <p className="text-muted-foreground mx-auto max-w-md text-lg">
          Join thousands of professionals who use AI transcription and note-taking to save time,
          impress clients, and stay effortlessly organized.
        </p>

        <div className="pt-8">
          <Button
            size="lg"
            onClick={() => router.push("/login")}
            className="shadow-glow-purple h-16 w-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 p-0 transition-all duration-300 hover:scale-110 hover:opacity-90"
          >
            <ArrowRight className="h-6 w-6" />
          </Button>
        </div>
      </div>

      <section className="w-full border-t border-gray-200 bg-purple-50 py-24" id="how-it-works">
        <div className="mx-auto max-w-6xl gap-12 px-6 lg:flex lg:items-center lg:justify-between">
          {/*left*/}
          <div className="space-y-8 lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
              From Meeting to Momentum: in Minutes
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: "1. Capture the Conversation",
                  text: "Aftermeet automatically records and transcribes your meeting with high accuracy, so you never miss a single insight or action item.",
                },
                {
                  title: "2. Auto-Subtask Generation",
                  text: "Large tasks are intelligently broken down into smaller, actionable steps, turning vague ideas into clear execution paths.",
                },
                {
                  title: "3. Smart Task Assignment",
                  text: "AI assigns ownership to the right person based on role, context, and previous project data, ensuring clarity and accountability.",
                },
                {
                  title: "4. Get a Head Start",
                  text: "For tasks like reports, designs, or code, Aftermeet generates the first draft or template automatically, so progress begins instantly.",
                },
                {
                  title: "5. Prioritize What Matters",
                  text: "The system prioritizes tasks by impact and deadlines, helping teams focus on what truly moves the needle.",
                },
              ].map(({ title, text }, i) => (
                <div key={i}>
                  <h3 className="text-lg font-semibold text-purple-600">{title}</h3>
                  <p className="text-gray-600">{text}</p>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => router.push("/login")}
              className="mt-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 text-white shadow-md transition hover:opacity-90"
            >
              Try Aftermeet Free →
            </Button>
          </div>

          {/* right illustration */}
          <div className="mt-12 flex justify-center lg:mt-0 lg:w-1/2">
            <div className="w-[85%] max-w-sm rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center shadow-lg">
              <div className="mb-4 h-24 rounded-md bg-purple-100"></div>
              <p className="font-medium text-gray-700">Generating Action Plan...</p>
              <div className="mt-4 flex justify-center space-x-4">
                <button className="rounded-full bg-purple-500 p-3"></button>
                <button className="rounded-full bg-gray-300 p-3"></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*why choose section */}
      <section className="bg-purple-90 border-t border-gray-200 py-24" id="why-choose">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h3 className="mb-3 text-lg font-semibold text-purple-600">Why Choose Aftermeet?</h3>
          <h2 className="mb-12 text-4xl font-bold text-gray-900 md:text-5xl">
            Meetings End. Progress Begins.
          </h2>

          <div className="grid gap-8 text-left md:grid-cols-3">
            {[
              [
                "🧠 Smarter Follow-ups",
                "AI ensures no idea or decision slips through, every key point becomes an actionable item.",
              ],
              [
                "🚀 Momentum Automation",
                "Aftermeet eliminates post-meeting stagnation by auto-generating tasks and drafts instantly.",
              ],
              [
                "👥 Clear Accountability",
                "Every action is linked to an owner, no confusion, no finger-pointing, just execution.",
              ],
              [
                "⚡ Faster Kickoffs",
                "Projects move forward right after the meeting ends, with AI-generated first drafts or templates.",
              ],
              [
                "📈 Intelligent Prioritization",
                "Helps teams focus on high-value tasks first, optimizing productivity and efficiency.",
              ],
              [
                "💬 Seamless Integration",
                "Works effortlessly with your favorite collaboration tools to push progress where it matters.",
              ],
            ].map(([title, text], i) => (
              <div
                key={i}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h4 className="mb-2 text-lg font-semibold">{title}</h4>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            onClick={() => router.push("/login")}
            className="mt-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 text-white shadow-md transition hover:opacity-90"
          >
            Start Building Momentum →
          </Button>
        </div>
      </section>

      {/* footer */}
      <footer className="absolute bottom-0 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 py-3 text-center text-sm text-white">
        <p className="opacity-90">
          aftermeet - made with ❤️ by Tanya, Siddhi, Amrita, Satyam, Prajjwal, Aditya.{" "}
          <span className="opacity-80">CS3077 Project</span>
        </p>
      </footer>
    </div>
  );
}
