# Exercise 0.2 + Sprint 1 — `#JusticeForHimassTanVuu` Social Evidence Feed

UIT S3T Lab 6 (`Lab 6 Web.pdf`, Slides 8, 9, 23).

## Key Upgrades Implemented
- **React 19 `createRoot` & Strict TypeScript + Zod**: `PostSchema` validates every incoming delta event at runtime.
- **Native Browser `FormData`**: `<EvidenceUploadForm />` builds standard `FormData` without Node `'form-data'` or manual boundary headers.
- **Pusher Delta Sync & Cleanup**: `useSocialFeed` prepends incoming `'inserted'` posts with `_id` deduplication (no full `/posts` refetch) and executes `channel.unbind_all()`, `pusher.unsubscribe('posts')`, `pusher.disconnect()` on unmount.
- **WCAG 2.2 AA Social Feed**: `<StoriesStrip />`, `<PostStream />`, and `<EvidencePostCard />` render semantic `<article>`, `<time>`, stable `key={post._id}`, and `<button aria-pressed aria-label>` actions.

## Verification Commands
```bash
npm install
npm run typecheck
npm run lint
npm test
npm run audit:deprecations
npm run build
```
