import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
// import admin from '@/lib/firebaseAdmin'; // <-- 1. We don't need Firebase Admin

// Type definitions (these are still useful)
interface Participant {
  name: string;
  role: string;
  uid: string;
}
interface AITaskOutput {
  description: string;
  ownerName: string;
  ownerRole: string;
  priority: 'High' | 'Medium' | 'Low';
  subtasks: { description: string; isComplete: boolean }[];
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
});

// The Master Prompt Builder (same as before)
// The Master Prompt Builder (Complete Version)
const createMasterPrompt = (
  notes: string,
  participants: Participant[]
) => {
  const participantList = participants
    .map((p) => `- ${p.name} (${p.role})`)
    .join('\n');

  return `You are an expert project management assistant.
Your goal is to extract all actionable tasks from a meeting and assign them to the correct person based on their role.

PARTICIPANTS & ROLES:
${participantList}

MEETING NOTES:
"""
${notes}
"""

INSTRUCTIONS:
1.  Analyze the notes and identify all primary tasks.
2.  For each task, break it down into 2-3 granular, actionable subtasks.
3.  Assign an 'ownerName' and 'ownerRole' for each primary task. The owner MUST be from the PARTICIPANTS list.
4.  Base your assignment on the person's role (e.g., 'Design' tasks go to the 'Designer').
5.  Assign a 'priority' for each task ('High', 'Medium', or 'Low').
6.  Respond ONLY with a valid JSON array of task objects, matching the schema.

JSON SCHEMA:
[
  {
    "description": "string",
    "ownerName": "string",
    "ownerRole": "string",
    "priority": "string",
    "subtasks": [
      { "description": "string", "isComplete": false }
    ]
  }
]
`;
};

export async function POST(request: Request) {
  try {
    // --- 2. We skip the entire Authentication block ---
    /*
    const authorization = request.headers.get('Authorization');
    if (!authorization) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authorization.split('Bearer ')[1];
    const decodedToken = await admin.auth().verifyIdToken(token);
    const { uid } = decodedToken;
    ...
    */

    // 3. Parse the Request Body (same as before)
    const body: {
      notes: string;
      groupId: string;
      meetingId: string;
      participants: Participant[];
    } = await request.json();

    const { notes, groupId, meetingId, participants } = body;
    if (!notes || !participants) {
      return NextResponse.json(
        { error: 'Missing notes or participants' },
        { status: 400 }
      );
    }

    // 4. Build the Prompt and Call Gemini (same as before)
    const prompt = createMasterPrompt(notes, participants);
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const responseText = result.response.text();
    let aiTasks: AITaskOutput[];

    try {
      aiTasks = JSON.parse(responseText);
    } catch (e) {
      console.error('Gemini JSON parsing error:', responseText);
      return NextResponse.json(
        { error: 'AI failed to return valid JSON.' },
        { status: 500 }
      );
    }

    // --- 5. We skip the entire Firestore Batch Write block ---
    /*
    const db = admin.firestore();
    const batch = db.batch();
    ...
    await batch.commit();
    */

    // 6. Send the AI's JSON *directly back to the tester (you!)*
    return NextResponse.json(aiTasks, { status: 200 });
    
  } catch (error) {
    console.error('Error in /api/test-process-meeting:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
