# Bug Reports

## About the App

This is a content management and blog platform. Users can:

- **Dashboard** (`/dashboard`) — view all posts with their status (Published/Draft), create new posts, filter by status tab
- **Blog** (`/blog`) — read published posts in a paginated listing, click through to individual posts
- **Editor** (`/editor/<id>`) — open any post to edit it in a rich text editor with a live word count
- **Settings** (`/dashboard/settings`) — update your name and bio

---

## Your Task

Six bugs have been reported. For each one:

1. Reproduce it in the browser following the steps described
2. Navigate the codebase to find where the relevant code lives
3. Use DevTools to trace the data flow and identify the root cause
4. Fix it (each fix requires writing 2–5 new lines of logic)
5. Document your investigation in the Google Doc

---

**Bug 1.** "The blog listing on page 1 only shows 2 posts instead of the expected 5, and there's no page 2 button even though we have more posts. Some posts seem to be missing entirely from the listing."

*To reproduce:* Go to `/blog`. Count the posts shown. There should be 5 on page 1 with a page 2 available.

---

**Bug 2.** "The word count in the post editor always shows 0 words, no matter how much I type."

*To reproduce:* Go to `/editor/post-1`. Type a few sentences. The word count badge at the top should update but stays at 0.

---

**Bug 3.** "Every post in the dashboard shows a gray 'Draft' badge — even posts that are clearly published and showing up on the blog."

*To reproduce:* Go to `/dashboard`. Every post has a gray "Draft" badge. Compare with `/blog` — those posts are published.

---

**Bug 4.** "I update my name in Settings and save it. If I navigate away and come back to Settings, the form still shows my old name."

*To reproduce:* Go to `/dashboard/settings`. Change the Name field to something new. Click Save Changes. Navigate to `/dashboard`. Come back to `/dashboard/settings`. The old name is showing again.

---

**Bug 5.** "Every blog post shows '1 min read' — even long articles that should take 3–4 minutes."

*To reproduce:* Go to `/blog` and open the first post "Getting Started with Next.js App Router". It shows "1 min read". The article is clearly longer than 1 minute.

---

**Bug 6.** "When I create a new post, it appears at the very bottom of the dashboard list instead of the top. The whole list also seems sorted backwards — older posts are at the top."

*To reproduce:* Go to `/dashboard`. Note the order of posts — "Introduction to Docker" (oldest) is at the top, "Getting Started with Next.js" (newest) is at the bottom. Click the New Post button — the new post appears at the very bottom.
