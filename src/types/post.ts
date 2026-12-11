import { z } from 'zod';

export const PostSchema = z.object({
  _id: z.string().min(1),
  authorUid: z.string().min(1),
  username: z.string().trim().min(1),
  caption: z.string().trim().min(1),
  mediaUrl: z.string().url(),
  createdAt: z.string().datetime(),
});

export type Post = z.infer<typeof PostSchema>;

export const StorySchema = z.object({
  id: z.string().min(1),
  player: z.string().min(1),
  tag: z.string().min(1),
  summary: z.string().min(1),
  timestamp: z.string().datetime(),
  severity: z.enum(['critical', 'verified', 'log']),
});

export type StoryProps = z.infer<typeof StorySchema>;

export interface PostProps {
  post: Post;
  liked?: boolean;
  verified?: boolean;
  shareCount?: number;
  onToggleLike?: (postId: string) => void;
  onToggleVerify?: (postId: string) => void;
  onShare?: (postId: string) => void;
}
