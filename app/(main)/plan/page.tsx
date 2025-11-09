"use client";
import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

const roleColors: Record<string, string> = {
  developer: "from-blue-500 to-indigo-500",
  designer: "from-pink-500 to-rose-500",
  "product manager": "from-green-500 to-emerald-500",
  marketing: "from-orange-500 to-amber-500",
  default: "from-gray-500 to-gray-700",
};

export default function PlanView() {
  const [plan, setPlan] = useState<{
    role: string;
    title: string;
    content: string;
  } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("ai_plan");
    if (stored) {
      try {
        setPlan(JSON.parse(stored));
      } catch {
        console.error("Invalid ai_plan data");
      }
    }
  }, []);

  if (!plan)
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-700">
        No plan data found.
      </div>
    );

  const { role, title, content } = plan;

  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-50 p-6">
      <div className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <div
          className={`bg-gradient-to-r text-center text-2xl font-bold text-white ${
            roleColors[role.toLowerCase()] || roleColors.default
          } mb-6 rounded-xl py-3`}
        >
          {role.charAt(0).toUpperCase() + role.slice(1)} Plan
        </div>

        <h2 className="mb-4 text-xl font-semibold text-gray-800">🧩 Task: {title}</h2>

        <div className="prose prose-slate max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
