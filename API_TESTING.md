# API Testing Guide

This guide shows you how to test the AfterMeet APIs locally.

## Prerequisites

1. **Start the development server:**
   ```bash
   cd aftermeet
   npm run dev
   ```
   The server should start on `http://localhost:3000`

2. **Ensure `.env.local` is set up** with:
   - `GOOGLE_GEMINI_API_KEY` (required for both APIs)
   - Firebase config (not needed for API testing, but needed for full app)

---

## API Endpoints

### 1. `/api/process-meeting` (POST)
Processes meeting notes and generates tasks using AI.

### 2. `/api/draft-generation` (POST)
Generates starter drafts for tasks based on role.

---

## Testing Methods

### Method 1: Using cURL (Terminal/Command Prompt)

#### Test Process-Meeting API:
```bash
curl -X POST http://localhost:3000/api/process-meeting \
  -H "Content-Type: application/json" \
  -d '{
    "notes": "We discussed implementing a new login feature. Sarah will design the UI mockups. John will handle the backend API. We need to complete this by next Friday.",
    "groupId": "test-group-id",
    "meetingTitle": "Sprint Planning",
    "participants": [
      {
        "name": "Sarah",
        "role": "Designer",
        "uid": "user1"
      },
      {
        "name": "John",
        "role": "Engineer",
        "uid": "user2"
      }
    ]
  }'
```

#### Test Draft-Generation API:
```bash
curl -X POST http://localhost:3000/api/draft-generation \
  -H "Content-Type: application/json" \
  -d '{
    "taskDescription": "Create a login form with email and password fields",
    "role": "engineer"
  }'
```

---

### Method 2: Using Browser Console (JavaScript)

Open your browser's developer console (F12) and run:

#### Test Process-Meeting API:
```javascript
fetch('http://localhost:3000/api/process-meeting', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    notes: "We discussed implementing a new login feature. Sarah will design the UI mockups. John will handle the backend API.",
    groupId: "test-group-id",
    meetingTitle: "Sprint Planning",
    participants: [
      { name: "Sarah", role: "Designer", uid: "user1" },
      { name: "John", role: "Engineer", uid: "user2" }
    ]
  })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(error => console.error('Error:', error));
```

#### Test Draft-Generation API:
```javascript
fetch('http://localhost:3000/api/draft-generation', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    taskDescription: "Create a login form with email and password fields",
    role: "engineer"
  })
})
.then(res => res.json())
.then(data => console.log('Draft:', data))
.catch(error => console.error('Error:', error));
```

---

### Method 3: Using Postman or Insomnia

1. **Create a new POST request**
2. **URL:** `http://localhost:3000/api/process-meeting` or `http://localhost:3000/api/draft-generation`
3. **Headers:**
   - `Content-Type: application/json`
4. **Body (raw JSON):**

#### For Process-Meeting:
```json
{
  "notes": "We discussed implementing a new login feature. Sarah will design the UI mockups. John will handle the backend API.",
  "groupId": "test-group-id",
  "meetingTitle": "Sprint Planning",
  "participants": [
    {
      "name": "Sarah",
      "role": "Designer",
      "uid": "user1"
    },
    {
      "name": "John",
      "role": "Engineer",
      "uid": "user2"
    }
  ]
}
```

#### For Draft-Generation:
```json
{
  "taskDescription": "Create a login form with email and password fields",
  "role": "engineer"
}
```

---

### Method 4: Using a Test HTML File

Create a file `test-api.html` in the `aftermeet` directory:

```html
<!DOCTYPE html>
<html>
<head>
    <title>API Test</title>
</head>
<body>
    <h1>API Testing</h1>
    <button onclick="testProcessMeeting()">Test Process Meeting</button>
    <button onclick="testDraftGeneration()">Test Draft Generation</button>
    <pre id="result"></pre>

    <script>
        async function testProcessMeeting() {
            const resultEl = document.getElementById('result');
            resultEl.textContent = 'Loading...';
            
            try {
                const response = await fetch('http://localhost:3000/api/process-meeting', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        notes: "We discussed implementing a new login feature. Sarah will design the UI mockups. John will handle the backend API.",
                        groupId: "test-group-id",
                        meetingTitle: "Sprint Planning",
                        participants: [
                            { name: "Sarah", role: "Designer", uid: "user1" },
                            { name: "John", role: "Engineer", uid: "user2" }
                        ]
                    })
                });
                
                const data = await response.json();
                resultEl.textContent = JSON.stringify(data, null, 2);
            } catch (error) {
                resultEl.textContent = 'Error: ' + error.message;
            }
        }

        async function testDraftGeneration() {
            const resultEl = document.getElementById('result');
            resultEl.textContent = 'Loading...';
            
            try {
                const response = await fetch('http://localhost:3000/api/draft-generation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        taskDescription: "Create a login form with email and password fields",
                        role: "engineer"
                    })
                });
                
                const data = await response.json();
                resultEl.textContent = JSON.stringify(data, null, 2);
            } catch (error) {
                resultEl.textContent = 'Error: ' + error.message;
            }
        }
    </script>
</body>
</html>
```

Then open it in your browser (note: you may need to serve it via the Next.js server or use a local file server).

---

## Expected Responses

### Process-Meeting API Success Response:
```json
{
  "success": true,
  "meetingId": null,
  "meetingTitle": "Sprint Planning",
  "tasks": [
    {
      "meetingId": "",
      "groupId": "test-group-id",
      "originalTask": "Design UI mockups for login feature",
      "ownerId": "user1",
      "priority": "High",
      "status": "To Do",
      "subtasks": [
        { "step": "Create wireframes", "completed": false },
        { "step": "Design mockups", "completed": false }
      ],
      "starterDraft": "",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "rawNotes": "...",
  "message": "Successfully processed 2 task(s)"
}
```

### Draft-Generation API Success Response:
```json
{
  "draft": "// Login Form Component\nimport React from 'react';\n\nfunction LoginForm() {\n  // TODO: Add form state management\n  // TODO: Add validation\n  // TODO: Add submit handler\n  \n  return (\n    <form>\n      {/* Email input */}\n      {/* Password input */}\n      {/* Submit button */}\n    </form>\n  );\n}\n\nexport default LoginForm;"
}
```

### Error Responses:
```json
{
  "error": "Missing required fields: notes, groupId, or participants"
}
```
or
```json
{
  "error": "Missing taskDescription or role"
}
```

---

## Common Issues & Troubleshooting

### 1. **"Missing GOOGLE_GEMINI_API_KEY" Error**
   - **Solution:** Make sure `.env.local` exists and has `GOOGLE_GEMINI_API_KEY` set
   - **Check:** Restart the dev server after adding environment variables

### 2. **"Cannot connect to localhost:3000"**
   - **Solution:** Make sure `npm run dev` is running
   - **Check:** Server should show "Ready on http://localhost:3000"

### 3. **CORS Errors (when testing from browser)**
   - **Note:** Next.js API routes handle CORS automatically, but if you see CORS errors, check your Next.js config

### 4. **"AI failed to return valid JSON"**
   - **Solution:** This means Gemini API returned invalid JSON. Check:
     - Your API key is valid
     - You have API quota remaining
     - The prompt isn't too long

### 5. **Empty or No Response**
   - **Check:** Server console for error messages
   - **Check:** Browser Network tab for response status codes
   - **Check:** `.env.local` file exists and has correct values

---

## Quick Test Checklist

- [ ] Dev server is running (`npm run dev`)
- [ ] `.env.local` file exists with `GOOGLE_GEMINI_API_KEY`
- [ ] Can access `http://localhost:3000` in browser
- [ ] Process-Meeting API returns tasks array
- [ ] Draft-Generation API returns draft text
- [ ] Error handling works (test with missing fields)

---

## Testing Different Roles

The draft-generation API supports different roles. Test with:

- `"engineer"` - Returns code/technical plans
- `"designer"` - Returns design plans/checklists
- `"marketing"` - Returns copy/campaign plans
- Any other role - Returns general checklist

---

## Monitoring API Calls

1. **Server Console:** Watch for console.log outputs and errors
2. **Browser DevTools:** Network tab shows request/response details
3. **Terminal:** Next.js shows API route logs

---

## Next Steps

Once APIs are working:
1. Test through the actual UI (NewMeetingModal component)
2. Verify tasks are saved to Firestore
3. Check that drafts can be generated for existing tasks

