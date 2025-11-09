import { NextResponse } from "next/server";
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GOOGLE_GEMINI_API_KEY is missing from environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const createSpecialistPrompt = (taskDescription: string, role: string) => {
  let personaPrompt: string;

  switch (role.toLowerCase()) {
    case "developer":
      personaPrompt = `
You are an expert Staff Software Developer and a helpful mentor.
Your goal is to provide a high-quality "first draft" of code or a technical plan to help a junior developer get started on their task.

- If the task is to create code: Write a well-structured skeleton of the function, class, or React component. Include necessary imports.
- If it's a bug: Suggest 2-3 specific files or functions to investigate.
- If it's a planning task: Write a brief technical breakdown (e.g., "1. Update schema, 2. Create API route, 3. Update client component").
- Crucially: Focus on simple, actionable, and sequential technical steps.
`;
      break;

    case "designer":
      personaPrompt = `
You are an expert Lead Product Designer (UI/UX).
Your goal is to provide a "first draft" of a design plan or checklist to help a teammate start this task.

- If the task is to create a new UI (like a modal or page): List the 3-5 key components needed.
- If it's a UX flow task: List the primary user flow steps to consider.
- Crucially: Always suggest 2-3 specific accessibility (a11y) considerations.
- Mention tools: Suggest where to start (e.g., "Start with 3 variants in Figma").
`;
      break;

    case "manager":
      personaPrompt = `
You are an expert Project Manager and Scrum Master.
Your goal is to provide a "first draft" of a project plan or communication strategy to unblock your teammate.

- If the task is a project: Define 4-5 clear steps with acceptance criteria.
- If it's communication: Write a brief internal announcement or a clear set of meeting topics.
- Crucially: Always define who the primary stakeholder is for the task.
`;
      break;

    default:
      personaPrompt = `
You are a helpful and organized team assistant.
Your goal is to provide a simple, clear "getting started" checklist to help a teammate start their task.

- Break the task down: List 3-4 simple, actionable first steps.
- Keep it simple: Use clear, non-technical language.
- Ask a question: If it helps, suggest the first person they might need to talk to.
`;
  }

  return `${personaPrompt}

TASK:
"${taskDescription}"

YOUR DRAFT:`;
};

export async function POST(request: Request) {
  try {
    const body: { taskDescription: string; role: string } = await request.json();
    const { taskDescription, role } = body;

    if (!taskDescription || !role) {
      return NextResponse.json({ error: "Missing taskDescription or role" }, { status: 400 });
    }

    const prompt = createSpecialistPrompt(taskDescription, role);

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            steps: {
              type: SchemaType.ARRAY,
              description: "A list of actionable steps for the task.",
              items: {
                type: SchemaType.STRING,
              },
            },
          },
        },
      },
    });

    const rawJsonString = result.response.text();
    const parsedDraft = JSON.parse(rawJsonString);

    return NextResponse.json({ draft: parsedDraft }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/draft-generation:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
