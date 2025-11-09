import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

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
    // 1. Parse the Request Body
    const body: {
      notes: string;
      groupId: string;
      meetingId?: string;
      meetingTitle?: string;
      participants: Participant[];
    } = await request.json();

    const { notes, groupId, meetingId, meetingTitle, participants } = body;
    if (!notes || !participants || !groupId) {
      return NextResponse.json(
        { error: 'Missing required fields: notes, groupId, or participants' },
        { status: 400 }
      );
    }

    // 3. Build the Prompt and Call Gemini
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

    // 4. Transform AI tasks to match Task interface format
    const transformedTasks = aiTasks.map((aiTask) => {
      // Find the owner's UID from participants
      const owner = participants.find(
        (p) => p.name === aiTask.ownerName || p.role === aiTask.ownerRole
      );
      const ownerId = owner?.uid || participants[0]?.uid || ''; // Fallback to first participant

      // Transform subtasks from AI format to Task interface format
      const transformedSubtasks = aiTask.subtasks.map((subtask) => ({
        step: subtask.description,
        completed: subtask.isComplete || false,
      }));

      return {
        meetingId: meetingId || '', // Will be set by client
        groupId,
        originalTask: aiTask.description,
        ownerId,
        priority: aiTask.priority,
        status: 'To Do' as const,
        subtasks: transformedSubtasks,
        starterDraft: '', // Will be generated later via draft-generation API
        createdAt: new Date().toISOString(),
      };
    });

    // 5. Return transformed tasks (client will save them)
    return NextResponse.json(
      {
        success: true,
        meetingId: meetingId || null,
        meetingTitle: meetingTitle || 'Untitled Meeting',
        tasks: transformedTasks,
        rawNotes: notes,
        message: `Successfully processed ${transformedTasks.length} task(s)`
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Error in /api/process-meeting:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
