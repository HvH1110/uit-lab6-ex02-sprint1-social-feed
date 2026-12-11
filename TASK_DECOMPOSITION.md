# Exercise 0.2 + Sprint 1 — Task Decomposition

**Source:** `Lab 6 Web.pdf`, Slide 8 ("Exercise 0.2: Native FormData, Stable Keys & Delta Feed Sync"), Slide 9 ("Sprint 1: #JusticeForHimassTanVuu Social Evidence Feed"), Slide 23 ("Sprint 1 Code Contract")

## 1. Task Analysis
| Requirement | Source | Engineering Interpretation | Verified By |
|---|---|---|---|
| Purge Node `'form-data'` & manual boundary headers | Slide 8 | `EvidenceUploadForm` builds native browser `FormData` (`caption`, `username`, `file`) and lets browser set boundary | Unit test + `audit:deprecations` |
| Fix `postDat` typo, JSX `console.log`, missing `key={post._id}` | Slide 8, 23 | Strictly typed `Post` via `PostSchema`; `PostStream` renders `<EvidencePostCard key={post._id} post={post} />` | Unit test + `tsc --noEmit` + zero console warnings |
| Accessible interactive actions | Slide 8, 9 | Like, Verify, Share are `<button>` elements with dynamic `aria-pressed` and `aria-label` (never `<div onClick>`) | Component a11y test + Playwright accessibility snapshot |
| Delta real-time sync (`useSocialFeed`) | Slide 8, 9, 23 | Subscribe to `'posts'` channel, bind `'inserted'`, validate with `PostSchema.safeParse`, deduplicate by `_id`, prepend `[doc, ...prev]` | Hook tests (dedup, invalid payload ignored, no refetch) |
| Clean resource teardown | Slide 8, 23 | Unmount cleanup calls `channel.unbind_all()`, `pusher.unsubscribe('posts')`, `pusher.disconnect()` | Hook unmount test |
| Component shells | Slide 9 | `<StoriesStrip />`, `<EvidenceUploadForm />`, `<PostStream />`, `<EvidencePostCard />` | Render & interaction tests |
| React 19 `createRoot` | Slide 9, 23 | `src/main.tsx` mounts `<StrictMode><App /></StrictMode>` via `createRoot` | Entry test |

## 2. Phases & Atomic Commits
| Phase | Stage | Deliverable | Commit |
|---|---|---|---|
| P0 | Analysis + Contract | `AGENTS.md`, `TASK_DECOMPOSITION.md`, `project-rules.md`, `AI_FAILURE_AUDIT.md` (Part A) | `docs(ex-0.2-s1): task decomposition, feed contract and slide review` |
| P1 | Scaffold | `package.json`, `tsconfig.json`, Vite/Vitest/ESLint config, `.env.example`, CI, audit script | `init(ex-0.2-s1): scaffold React 19 TS strict feed workspace` |
| P2 | Fail Test | Contract tests for `PostSchema`, `useSocialFeed`, `StoriesStrip`, `EvidenceUploadForm`, `PostStream` + red log | `test(ex-0.2-s1): failing contract tests for delta sync, FormData and WCAG feed` |
| P3a | Implement | `src/types/post.ts`, `src/hooks/useSocialFeed.ts` | `feat(ex-0.2-s1): Zod PostSchema and useSocialFeed delta hook with teardown` |
| P3b | Implement | `StoriesStrip`, `EvidenceUploadForm`, `EvidencePostCard`, `PostStream`, `App`, `main.tsx` -> green | `feat(ex-0.2-s1): JusticeForHimassTanVuu social evidence feed with native FormData` |
| P4 | Refactor | `src/styles.css`, WCAG 2.2 AA contrast & 44px touch targets | `style(ex-0.2-s1): accessible feed layout, story strip and card polish` |
| P5 | Verify | `typecheck`, `lint`, `test`, `audit:deprecations`, `build`, Playwright Chrome DOM audit + Part B audit | `docs(ex-0.2-s1): verification evidence, Playwright a11y audit and AI audit` |
