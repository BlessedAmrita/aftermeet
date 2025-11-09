import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Initialize Gemini client properly
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

// ✅ Create role-based prompt
const createSpecialistPrompt = (taskDescription: string, role: string) => {
  let personaPrompt: string;

  switch (role.toLowerCase()) {
    case "developer":
      personaPrompt = `
You are an expert Staff Software Developer and a helpful mentor.
Your goal is to provide a high-quality "first draft" of code or a technical plan to help a junior developer get started.

- If the task is to create code: Write a clean, well-structured skeleton (functions, classes, or React components) with proper imports.
- If it's a bug: Suggest 2–3 specific files or functions to investigate.
- If it's a planning task: Write a concise breakdown (e.g., "1. Update schema, 2. Create API route, 3. Update client component").
- Focus on actionable, sequential technical steps.
`;
      break;

    case "designer":
      personaPrompt = `
You are an expert Lead Product Designer (UI/UX).
Your goal is to provide a "first draft" design plan or checklist to help your teammate begin.

- For UI tasks: List the 3–5 core components needed.
- For UX flow tasks: List key user journey steps.
- Always mention 2–3 accessibility (a11y) considerations.
- Suggest tools or methods (e.g., "Start with 3 variants in Figma").
`;
      break;

    case "product manager":
      personaPrompt = `
You are an expert Product Manager.
Your goal is to provide a clear, actionable draft of a project plan or product brief.

- Break down the project into 4–5 clear milestones with acceptance criteria.
- Identify the main stakeholders.
- Include success metrics or KPIs where relevant.
- Focus on clarity and alignment between teams.
`;
      break;

    case "marketing":
      personaPrompt = `
You are a creative and data-driven Marketing Strategist.
Your goal is to draft a marketing outline or campaign plan.

- Suggest 3–4 core ideas or content pillars.
- Include target audience, key message, and call to action.
- Mention useful tools (e.g., "Use Canva for visuals, Buffer for scheduling").
- Keep tone professional but engaging.
`;
      break;

    default:
      personaPrompt = `
You are a helpful and organized teammate.
Your goal is to provide a clear, simple "getting started" checklist.

- Break the task down into 3–4 actionable first steps.
- Use clear, non-technical language.
- Optionally suggest who to collaborate with first.
`;
  }

  return `${personaPrompt}

TASK:
"${taskDescription}"

YOUR DRAFT:`;
};

// ✅ Handle POST request
export async function POST(request: Request) {
  try {
    const body: { taskDescription: string; role: string } = await request.json();
    const { taskDescription, role } = body;

    if (!taskDescription || !role) {
      return NextResponse.json({ error: "Missing taskDescription or role" }, { status: 400 });
    }

    // Build the prompt and call Gemini
    const prompt = createSpecialistPrompt(taskDescription, role);
    const result = await model.generateContent(prompt);

    const draft = result.response.text();

    return NextResponse.json({ draft }, { status: 200 });
  } catch (error: any) {
    console.error("Error in /api/draft-generation:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
