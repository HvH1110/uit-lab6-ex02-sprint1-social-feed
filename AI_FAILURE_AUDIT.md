# Exercise 0.2 + Sprint 1 — AI Failure Audit

## Part A — Legacy Lab 6 & AI Slide-Code Review (Slides 8, 9, 23)

### 0.2-A1 — Node-only `'form-data'` package imported into Vite browser bundle
- **Prompt / Context:** Building multipart upload submission in React client (legacy Lab 6 p.29).
- **Faulty Output:** `import FormData from 'form-data';` + `headers: { 'Content-Type': 'multipart/form-data; boundary=...' }`
- **Root Cause:** `'form-data'` is a Node.js library using Node `Stream`/`Buffer` APIs that crash Vite browser builds; overriding `Content-Type` manually strips or mismatches the browser's computed boundary.
- **Verified Fix:** Use the native browser `FormData` global (`new FormData()`) and never manually override `Content-Type` when sending `FormData`.

### 0.2-A2 — `postDat` typo ReferenceError & missing `key={post._id}`
- **Prompt / Context:** Mapping posts in feed stream (legacy Lab 6 p.23 & p.27).
- **Faulty Output:** `posts.map((post) => <Post caption={postDat.caption} />)`
- **Root Cause:** Untyped JavaScript failed to catch the `postDat` variable typo (`ReferenceError` at runtime) and omitted React reconciliation `key={post._id}`.
- **Verified Fix:** TypeScript strict mode (`noImplicitAny: true`) + Zod `PostSchema` + `<EvidencePostCard key={post._id} post={post} />`.

### 0.2-A3 — Clickable `<div>` & JSX `console.log` anti-patterns
- **Prompt / Context:** Rendering Like / Comment / Share post actions (legacy Lab 6).
- **Faulty Output:** `<div className="post__option" onClick={handleLike}>{console.log(post)} Like</div>`
- **Root Cause:** Clickable `<div>` lacks keyboard focus, Enter/Space activation, and `aria-pressed` semantics (WCAG 2.2 AA failure); `console.log` inside JSX leaks noisy expressions into render.
- **Verified Fix:** Semantic `<button type="button" aria-pressed={liked} aria-label={...}>` with zero debug logs in JSX.

### 0.2-A4 — Full-feed refetch & leaked Pusher listeners
- **Prompt / Context:** Subscribing to Pusher real-time post events.
- **Faulty Output:** `channel.bind('inserted', () => fetch('/api/posts'))` with empty `useEffect` return.
- **Root Cause:** Re-fetching the entire `/posts` collection wastes bandwidth on every event; omitting `channel.unbind_all()`, `pusher.unsubscribe('posts')`, and `pusher.disconnect()` causes duplicate handlers and WebSocket leaks across StrictMode remounts.
- **Verified Fix:** `useSocialFeed` validates incoming delta payloads with `PostSchema.safeParse`, prepends with `_id` deduplication, and tears down all listeners + WebSocket on unmount.

## Part B — Implementation & Verification Failures
*(Populated during P2–P5)*
