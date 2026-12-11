import type { Post } from '../types/post';
import { EvidencePostCard } from './EvidencePostCard';

export interface PostStreamProps {
  posts: Post[];
}

export function PostStream({ posts }: PostStreamProps) {
  if (posts.length === 0) {
    return (
      <section className="post-stream" aria-label="Evidence post stream">
        <p className="empty-state">No evidence posts match the selected filter.</p>
      </section>
    );
  }

  return (
    <section className="post-stream" aria-label="Evidence post stream">
      {posts.map((post) => (
        <EvidencePostCard key={post._id} post={post} />
      ))}
    </section>
  );
}
