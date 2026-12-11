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

### 0.2-B1 — Missing `@types/node` in initial `devDependencies`
- **Prompt / Context:** Running `npm run typecheck` on `feed-hygiene.test.ts` (`node:fs` / `node:path`).
- **Faulty Output:** `error TS2688: Cannot find type definition file for 'node'`.
- **Root Cause:** Unlike Repo 1 (where `@types/node` arrived transitively), Repo 2 did not declare `@types/node` in `devDependencies`.
- **Verified Fix:** Added `@types/node@^22.15.0` to `devDependencies`; `tsc --noEmit` passed with 0 errors.

### 0.2-B2 — Console 404 from missing inline favicon & Windows `shell: true` preview leak
- **Prompt / Context:** Running real headless Chrome Playwright accessibility audit (`scripts/playwright-a11y-check.mjs`).
- **Faulty Output:** First run reported `Console errors: 1` (browser `/favicon.ico` 404) and `spawn('npx.cmd', ..., { shell: true })` triggered Node `DEP0190` while leaving the child `vite preview` server open.
- **Root Cause:** `index.html` lacked `<link rel="icon" href="data:," />`, and spawning `npx.cmd` via shell leaked child handles on Windows `SIGTERM`.
- **Verified Fix:** Added inline empty icon `<link rel="icon" href="data:," />` in `index.html` and switched `playwright-a11y-check.mjs` to Vite's native JS `preview()` API with `server.httpServer.closeAllConnections()` + `close()`. Re-run verified `Console errors: 0`, `Buttons checked: 11, Unlabeled: 0`, and `aria-pressed: false -> true`.
