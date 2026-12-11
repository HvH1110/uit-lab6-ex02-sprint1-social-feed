# Exercise 0.2 + Sprint 1 — Rules, Constraints & Interface Contract

## 1. Constraints
1. Strict TypeScript (`strict: true`, zero `any`).
2. `PostSchema` validated with `zod@^4.6.7` at every Pusher delta boundary (`safeParse`). Malformed payloads are ignored cleanly without throwing or corrupting state.
3. `useSocialFeed` never triggers a full `/posts` refetch on `'inserted'`; it merges deltas with `_id` deduplication (`prev.some(p => p._id === doc._id) ? prev : [doc, ...prev]`).
4. On unmount, `useSocialFeed` calls `channel.unbind_all()`, `pusher.unsubscribe('posts')`, and `pusher.disconnect()`.
5. Interactive post actions (`Like`, `Verify`, `Share`) must be native `<button>` elements with `aria-pressed` and descriptive `aria-label` (minimum 44x44 CSS px target).
6. `EvidenceUploadForm` uses native browser `FormData` only (zero Node `'form-data'`).

## 2. Interface Contract

### `src/types/post.ts`
```ts
export const PostSchema: z.ZodObject<{
  _id: z.ZodString;
  authorUid: z.ZodString;
  username: z.ZodString;
  caption: z.ZodString;
  mediaUrl: z.ZodString;
  createdAt: z.ZodString;
}>;
export type Post = z.infer<typeof PostSchema>;

export interface StoryProps {
  id: string;
  player: string;
  tag: string;
  summary: string;
  timestamp: string;
  severity: 'critical' | 'verified' | 'log';
}

export interface PostProps {
  post: Post;
  liked?: boolean;
  verified?: boolean;
  shareCount?: number;
  onToggleLike?: (postId: string) => void;
  onToggleVerify?: (postId: string) => void;
  onShare?: (postId: string) => void;
}
```

### `src/hooks/useSocialFeed.ts`
```ts
export interface PusherChannelLike {
  bind(event: string, cb: (rawDoc: unknown) => void): void;
  unbind_all(): void;
}
export interface PusherClientLike {
  subscribe(channelName: string): PusherChannelLike;
  unsubscribe(channelName: string): void;
  disconnect(): void;
}
export function useSocialFeed(
  initialPosts: Post[],
  createClient?: () => PusherClientLike
): {
  posts: Post[];
  prependLocalPost: (post: Post) => void;
};
```

### Component Shells
- `<StoriesStrip stories={stories} selectedPlayer={...} onSelectPlayer={...} />`
- `<EvidenceUploadForm onSubmitFormData={(fd: FormData, previewPost: Post) => void} />`
- `<PostStream posts={posts} ... />`
- `<EvidencePostCard post={post} ... />`
