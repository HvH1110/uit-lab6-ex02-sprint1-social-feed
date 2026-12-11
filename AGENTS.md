# AGENTS.md — Linux Foundation AAIF Repository Contract

## Approved Technology Stack
- Frontend: React 19 (`createRoot`), TypeScript strict mode (`strict: true`, zero `any`), Zod v4 (`PostSchema`, `StorySchema`)
- Realtime Delta Sync: `pusher-js` with `_id` deduplication and explicit `unbind_all()` + `unsubscribe('posts')` + `disconnect()` teardown
- Testing & Verification: Vitest + React Testing Library + Playwright Accessibility Snapshot, ESLint, `tsc --noEmit`

## Mandatory Verification Pipeline
1. `npm run typecheck` (`tsc --noEmit`) — 0 errors
2. `npm run lint` (ESLint) — 0 errors
3. `npm test` (Vitest unit & integration suite) — all green
4. `npm run audit:deprecations` — 0 banned API violations
5. `npm run build` — clean Vite production bundle

## Strictly Forbidden Patterns
- DO NOT import Node-only `'form-data'` in browser client code or set manual multipart boundary headers
- DO NOT omit `key={post._id}` in feed `.map()` lists
- DO NOT use clickable `<div className="post__option">` — always use semantic `<button>` with `aria-pressed` / `aria-label`
- DO NOT embed `console.log` inside JSX ternary expressions
- DO NOT trigger full `/posts` refetches on Pusher events or omit `channel.unbind_all()` / `pusher.disconnect()` cleanup
