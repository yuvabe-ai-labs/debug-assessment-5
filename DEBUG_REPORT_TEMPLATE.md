# Assessment 5 — Debug Report

**Intern name:**
**Date:**
**Total time spent:**

---

## How to use this template

Copy this entire markdown into a Google Doc. Fill in each section as you investigate. Attach DevTools screenshots inline. Submit the Google Doc link in your PR description.

---

## Bug 1 — Blog listing shows wrong posts, pagination broken

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Navigate to /blog
2. Observed: only ___ posts visible (expected 5), no pagination controls

**How you found the relevant code:**
(What did you search for? What file path did you follow?)

**Breakpoints set and what you observed:**
1. Breakpoint in ___ → saw ___
2. Breakpoint in ___ → saw ___

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Bug 2 — Word count always shows 0

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Open /editor/post-1
2. Type text
3. Observed: word count stays at 0

**How you found the relevant code:**

**What React DevTools showed:**

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Bug 3 — All posts show Draft badge

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Go to /dashboard
2. All badges show "Draft" including published posts

**How you found the relevant code:**

**What React DevTools props showed at each component level:**

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Bug 4 — Settings form shows stale data

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Go to /dashboard/settings, change name, click Save Changes
2. Navigate away, come back
3. Observed: old name in the form

**How you found the relevant code:**

**What React DevTools hooks panel showed:**

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Bug 5 — Reading time always "1 min read"

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Open any blog post
2. Observed: "1 min read" regardless of length

**How you found the relevant code:**

**What you saw when you stepped through the function in Sources:**

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Bug 6 — Posts sorted wrong, new post at bottom

**DevTools tab(s) used:**

**Steps to reproduce:**
1. Go to /dashboard
2. Note post order (oldest at top)
3. Click New Post — it appears at the bottom

**How you found the relevant code:**

**What React DevTools state showed:**

**Root cause (in your own words):**

**File and function name:**

**Code you wrote to fix it:**
```
(paste your fix here)
```

---

## Reflection

Which part of navigating the large codebase was hardest?

Which DevTools technique was most useful for this assessment?

What's one habit you'll adopt when debugging unfamiliar codebases?
