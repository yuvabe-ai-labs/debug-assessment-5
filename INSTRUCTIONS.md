# Assessment Instructions

**Time limit: 3 hours**

This assessment uses a real open-source Next.js codebase as its base. You are working in an unfamiliar large codebase — navigating the code structure is part of the challenge. Each bug has its root cause in one part of the codebase and its visible symptom somewhere else entirely.

## Setup

1. Fork this repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone <your-fork-url>
   cd task-assessment-5
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Start the dev server:
   ```bash
   pnpm dev
   ```
5. Open http://localhost:3005
6. Install the **React Developer Tools** browser extension if you don't have it

## What to do

For each symptom in `SYMPTOMS.md`:

1. **Reproduce** the symptom exactly as described
2. **Navigate the codebase** — use the file explorer, search for component names, follow import chains to find where the relevant code lives
3. **Trace using DevTools** — follow the data from where the symptom appears back to its origin:
   - **Sources tab** — set breakpoints, step through functions, inspect the Scope panel to see what values are at each point
   - **React DevTools** — inspect props and hook state at each component level to find where a value becomes wrong
4. **Prove the root cause** before editing any code — document what you saw in DevTools
5. **Fix it** — each fix requires writing 2–5 lines of new logic
6. **Fill in the Google Doc** using `DEBUG_REPORT_TEMPLATE.md` (your lead will share the Doc link)

## Submission

1. Push all your fixes to your fork
2. Open a Pull Request back to the original repo
3. **Attach the Google Doc link** in the PR description
4. Each fix must be its own commit using the format below

## Commit Message Format

```
fix(bug-N): <one-line description>

DevTools used: <Sources / React DevTools / Network / Console>
Navigation: <how you found the relevant file — what you searched for, what you followed>
Investigation: <2-3 sentences on what you found during your trace>
Root cause: <what was wrong and in which file>
Fix: <what code you wrote to fix it>
```

## Tips

- The symptom and the root cause are in **different files**. Start at the symptom component, then trace the data back through props, hooks, and utilities.
- Use **Ctrl+P** in VS Code to search for files by name. Use **Ctrl+Shift+F** to search the whole codebase for a function or variable name.
- In React DevTools, compare the same value at different levels of the component tree to find where it goes wrong.
- In Sources, set breakpoints at both where the symptom appears AND inside the utility/hook that produces the value.
- Each fix requires writing new lines of code — not just changing a single value.
