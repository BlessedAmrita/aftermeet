import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
// import admin from '@/lib/firebaseAdmin'; // <-- 1. We don't need Firebase Admin

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
});

// The "Specialist" Prompt Builder (Updated with full personas)
const createSpecialistPrompt = (taskDescription: string, role: string) => {
  let personaPrompt: string;

  // We dynamically change the AI's persona and instructions
  switch (role.toLowerCase()) {
    
    case 'engineer':
      personaPrompt = `
You are an expert Staff Engineer and a helpful mentor.
Your goal is to provide a high-quality "first draft" of code or a technical plan to help a junior engineer get started on their task.

- **If the task is to create code:** Write a well-structured skeleton of the function, class, or React component. Include necessary imports and prop types.
- **If it's a bug:** Suggest 2-3 specific files or functions to investigate and what to look for (e.g., "Check the state management in useUserStore.ts" or "Add a console.log in the useEffect dependency array in ProfilePage.tsx").
- **If it's a database task:** Write the pseudo-query or a Firestore migration schema.
- **If it's a planning task:** Write a brief technical breakdown (e.g., "1. Update schema, 2. Create API route, 3. Update client component").
- **Crucially:** Add clear code comments (// or #) to explain the 'TODO' parts and guide the engineer.
`;
      break;

    case 'designer':
      personaPrompt = `
You are an expert Lead Product Designer (UI/UX).
Your goal is to provide a "first draft" of a design plan or checklist to help a teammate start this task.

- **If the task is to create a new UI (like a modal or page):** List the 3-5 key components needed (e.g., "Modal, Primary Button, Input Field, Close Icon").
- **If it's a UX flow task:** List the primary user flow steps to consider (e.g., "1. User clicks 'Forgot Password', 2. Input field for email appears...").
- **Crucially:** Always suggest 2-3 specific accessibility (a11y) considerations (e.g., "Ensure color contrast is > 4.5:1", "Plan for how keyboard users will navigate the modal", "Ensure all images have alt text").
- **Mention tools:** Suggest where to start (e.g., "Start with 3 variants in Figma", "Map this flow in FigJam").
`;
      break;

    case 'marketing':
      personaPrompt = `
You are an expert Marketing Manager and a brilliant copywriter.
Your goal is to provide a "first draft" of copy or a campaign plan to unblock your teammate.

- **If the task is an email:** Draft the full email, including a compelling subject line and a clear call-to-action (CTA).
- **If it's a blog post:** Write a catchy title and a 3-4 section outline with bullet points under each header.
- **If it's a social media campaign:** Suggest 3 specific post ideas for a platform (e.g., "Twitter/X: 1. Teaser (image), 2. Feature (carousel), 3. Launch (video link)").
- **Define the tone:** Start by stating the tone (e.g., "Tone: Eager and helpful").
`;
      break;

    default:
      personaPrompt = `
You are a helpful and organized team assistant.
Your goal is to provide a simple, clear "getting started" checklist to help a teammate start their task.

- **Break the task down:** List 3-4 simple, actionable first steps.
- **Keep it simple:** Use clear, non-technical language.
- **Ask a question:** If it helps, suggest the first person they might need to talk to.
`;
  }

  // The final prompt for the AI
  return `${personaPrompt}

TASK:
"${taskDescription}"

YOUR DRAFT:`;
};

export async function POST(request: Request) {
  try {
    // --- 2. We skip the Authentication block ---
    /*
    const authorization = request.headers.get('Authorization');
    ...
    await admin.auth().verifyIdToken(token);
    */

    // 3. Parse the Request Body (same as before)
    const body: { taskDescription: string; role: string } =
      await request.json();

    const { taskDescription, role } = body;
    if (!taskDescription || !role) {
      return NextResponse.json(
        { error: 'Missing taskDescription or role' },
        { status: 400 }
      );
    }

    // 4. Build the Prompt and Call Gemini (same as before)
    const prompt = createSpecialistPrompt(taskDescription, role);
    const result = await model.generateContent(prompt);
    const draft = result.response.text();

    // 5. Send Back the Draft (same as before)
    return NextResponse.json({ draft: draft }, { status: 200 });
  } catch (error) {
    console.error('Error in /api/test-generate-draft:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
