# Full Flow Testing Guide

This guide walks you through testing the complete AfterMeet application flow in your browser.

## Prerequisites

1. ✅ Server is running (`npm run dev`)
2. ✅ `.env.local` is configured with Firebase and Gemini API keys
3. ✅ Browser is open at `http://localhost:3000`

---

## Step-by-Step Testing Flow

### Phase 1: Create Test Accounts

#### Account 1: Designer (Sarah)

1. Go to `http://localhost:3000/signup`
2. Fill in:
   - **Email:** `sarah@test.com`
   - **Password:** `password123`
   - **Name:** `Sarah Designer`
   - **Role:** `Designer`
3. Click "Sign Up"
4. ✅ Should redirect to dashboard
5. **Logout** (click logout button in header)

#### Account 2: Engineer (John)

1. Go to `http://localhost:3000/signup`
2. Fill in:
   - **Email:** `john@test.com`
   - **Password:** `password123`
   - **Name:** `John Engineer`
   - **Role:** `Developer` (or Engineer)
3. Click "Sign Up"
4. ✅ Should redirect to dashboard
5. **Logout**

#### Account 3: Product Manager (Mike)

1. Go to `http://localhost:3000/signup`
2. Fill in:
   - **Email:** `mike@test.com`
   - **Password:** `password123`
   - **Name:** `Mike PM`
   - **Role:** `Product Manager`
3. Click "Sign Up"
4. ✅ Should redirect to dashboard
5. **Logout**

---

### Phase 2: Create a Group

1. **Login as Sarah** (`sarah@test.com` / `password123`)

2. Navigate to **Groups** page (click "Groups" in navigation)

3. Click **"Create Group"** button

4. Enter group name: `Sprint Planning Team`

5. Click **"Create Group"**

6. ✅ Should see:
   - Success toast: "Group 'Sprint Planning Team' created successfully!"
   - New group card appears
   - **Copy the Invite Code** (shown on the group card) **MN750H**

---

### Phase 3: Add Members to Group

#### Add John (Engineer)

1. **Logout** from Sarah's account
2. **Login as John** (`john@test.com` / `password123`)
3. Go to **Groups** page
4. Click **"Join Group"** button
5. Paste the **Invite Code** you copied
6. Click **"Join Group"**
7. ✅ Should see:
   - Success toast: "Joined group 'Sprint Planning Team' successfully!"
   - Group appears in John's groups list

#### Add Mike (Product Manager)

1. **Logout** from John's account
2. **Login as Mike** (`mike@test.com` / `password123`)
3. Go to **Groups** page
4. Click **"Join Group"** button
5. Paste the same **Invite Code**
6. Click **"Join Group"**
7. ✅ Should see group in Mike's list

---

### Phase 4: Test Meeting Processing

1. **Login as Sarah** (or any group member)

2. Go to **Dashboard** or **Groups** page

3. Look for **"Process New Notes"** or **"New Meeting"** button
   - If on Dashboard: Click the "Process New Notes" button
   - If on Groups: Click on the group card to open meeting modal

4. Fill in the meeting form:
   - **Meeting Title:** `Q1 Sprint Planning`
   - **Select Group:** Choose "Sprint Planning Team"
   - **Meeting Notes:** Paste this sample:

     ```
     Sprint Planning Meeting - January 15, 2024

     Attendees: Sarah (Developer), John (Designer), Mike (PM)

     Discussion:
     - We need to build a new login feature with email and password
     - Sarah will create the UI mockups and design system
     - John will implement the backend API and authentication logic
     - Mike will write the product requirements document
     - Target completion: End of next week
     - We also discussed adding a "Forgot Password" feature
     ```

5. Click **"Process Notes"** or **"Process Meeting"**

6. ✅ Should see:
   - Loading state ("Processing...")
   - Success toast: "Successfully created X task(s)!"
   - Redirect to **Tasks** page

---

### Phase 5: Verify Tasks Were Created

1. On the **Tasks** page, you should see:
   - ✅ Multiple tasks created from the meeting
   - ✅ Tasks assigned to different owners (Sarah, John, Mike)
   - ✅ Priority levels (High, Medium, Low)
   - ✅ Subtasks for each task
   - ✅ Status: "To Do"

2. **Click on a task** to see details:
   - ✅ Task description
   - ✅ Assigned owner
   - ✅ Priority badge
   - ✅ Subtasks list
   - ✅ Status dropdown

3. **Test status update:**
   - Click on a task
   - Change status from "To Do" to "In Progress"
   - ✅ Status should update
   - ✅ Task should reflect new status in list

---

### Phase 6: Test Draft Generation (Optional)

1. **Click on a task** that's assigned to an Engineer (John's task)

2. Look for **"Generate Draft"** or similar button
   - If not visible, this feature may need to be added to the UI

3. If available:
   - Click the button
   - ✅ Should see AI-generated starter code/plan
   - ✅ Draft should appear in task details

---

### Phase 7: Test Schedule View

1. Navigate to **Schedule** page

2. ✅ Should see:
   - Calendar with tasks
   - Active tasks list
   - Tasks from your groups

3. **Verify:**
   - Tasks appear on correct dates
   - Priority colors are visible
   - Only active (non-complete) tasks shown

---

## Testing Checklist

### Authentication & User Management

- [ ] Can create multiple accounts
- [ ] Can login with different accounts
- [ ] Username displays correctly in navbar ("Welcome back {name}")
- [ ] Can logout successfully

### Groups

- [ ] Can create a new group
- [ ] Invite code is generated
- [ ] Can join group with invite code
- [ ] Multiple users can join same group
- [ ] Group appears in all members' group lists

### Meeting Processing

- [ ] Can open meeting modal
- [ ] Can select a group
- [ ] Can enter meeting notes
- [ ] API processes notes successfully
- [ ] Tasks are created and saved
- [ ] Redirects to tasks page after processing

### Tasks

- [ ] Tasks appear in tasks list
- [ ] Tasks have correct owners assigned
- [ ] Tasks have priorities (High/Medium/Low)
- [ ] Tasks have subtasks
- [ ] Can view task details
- [ ] Can update task status
- [ ] Tasks filter by status/priority

### Schedule

- [ ] Schedule page loads
- [ ] Tasks appear in calendar
- [ ] Active tasks list shows correct tasks

---

## Common Issues & Solutions

### Issue: "No groups found" after creating

- **Solution:** Refresh the page or check browser console for errors
- **Check:** Firestore rules allow group creation

### Issue: "Failed to process meeting notes"

- **Check:**
  - `.env.local` has `GOOGLE_GEMINI_API_KEY`
  - API key is valid and has quota
  - Browser console for detailed error

### Issue: Tasks not appearing

- **Check:**
  - Firestore rules allow task creation
  - Collection name is `tasks` (lowercase)
  - Browser console for errors
  - Network tab to see if API call succeeded

### Issue: "Authentication required"

- **Solution:** Make sure you're logged in
- **Check:** Firebase Auth is configured correctly

### Issue: Can't join group

- **Check:**
  - Invite code is correct (case-sensitive)
  - Group exists in Firestore
  - User is not already a member

---

## Advanced Testing Scenarios

### Test 1: Multiple Meetings

1. Process 2-3 different meetings in the same group
2. ✅ Verify all tasks appear in tasks list
3. ✅ Verify tasks are linked to correct meetings

### Test 2: Task Assignment Accuracy

1. Process meeting with clear role-based tasks
2. ✅ Verify:
   - Design tasks → Assigned to Designer
   - Engineering tasks → Assigned to Engineer
   - Product tasks → Assigned to PM

### Test 3: Large Meeting Notes

1. Process a long meeting transcript (500+ words)
2. ✅ Verify:
   - API handles large input
   - Multiple tasks are extracted
   - No timeout errors

### Test 4: Edge Cases

1. **Empty notes:** Try processing with minimal text
2. **No participants:** Test with empty participants array
3. **Invalid group:** Try processing with non-existent group ID

---

## Browser DevTools Tips

### Monitor Network Requests

1. Open DevTools (F12)
2. Go to **Network** tab
3. Filter by **Fetch/XHR**
4. Watch for:
   - `/api/process-meeting` calls
   - `/api/draft-generation` calls
   - Firestore requests

### Check Console for Errors

1. Open **Console** tab
2. Look for:
   - Red error messages
   - Firebase errors
   - API errors

### Inspect Firestore Data

1. Go to Firebase Console
2. Navigate to Firestore Database
3. Check collections:
   - `users` - Should have your test accounts
   - `groups` - Should have created groups
   - `meetings` - Should have meeting documents
   - `tasks` - Should have generated tasks

---

## Expected Results Summary

After completing all phases, you should have:

✅ **3 user accounts** in Firestore `users` collection  
✅ **1 group** with 3 members in `groups` collection  
✅ **1 meeting** document in `meetings` collection  
✅ **3-5 tasks** in `tasks` collection (depending on meeting notes)  
✅ **Tasks assigned** to different users based on roles  
✅ **All features working** end-to-end

---

## Quick Test Script

If you want to test quickly:

1. **Create 2 accounts** (Designer + Engineer)
2. **Create 1 group** (join both users)
3. **Process 1 meeting** with clear task assignments
4. **Verify tasks** appear and are assigned correctly

This covers the core functionality in ~5 minutes!

---

## Need Help?

- Check browser console for errors
- Check server terminal for API errors
- Verify `.env.local` is configured
- Check Firestore rules are deployed
- Review `INTEGRATION_ISSUES.md` for known issues
