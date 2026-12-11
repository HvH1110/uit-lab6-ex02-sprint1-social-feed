import { useState } from 'react';
import type { PostProps } from '../types/post';

export function EvidencePostCard({
  post,
  liked: controlledLiked,
  verified: controlledVerified,
  shareCount: controlledShares,
  onToggleLike,
  onToggleVerify,
  onShare,
}: PostProps) {
  const [localLiked, setLocalLiked] = useState(false);
  const [localVerified, setLocalVerified] = useState(false);
  const [localShares, setLocalShares] = useState(0);

  const liked = controlledLiked ?? localLiked;
  const verified = controlledVerified ?? localVerified;
  const shareCount = controlledShares ?? localShares;

  const handleLike = () => {
    if (onToggleLike) onToggleLike(post._id);
    else setLocalLiked((v) => !v);
  };

  const handleVerify = () => {
    if (onToggleVerify) onToggleVerify(post._id);
    else setLocalVerified((v) => !v);
  };

  const handleShare = () => {
    if (onShare) onShare(post._id);
    else setLocalShares((n) => n + 1);
  };

  return (
    <article className="evidence-card">
      <header className="card-header">
        <h3>{post.username}</h3>
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </time>
      </header>

      <img
        src={post.mediaUrl}
        alt={post.caption}
        loading="lazy"
        className="media-preview"
      />

      <p className="card-caption">{post.caption}</p>

      <footer className="card-actions">
        <button
          type="button"
          className="action-btn"
          aria-pressed={liked}
          aria-label={`Like evidence post by ${post.username}`}
          onClick={handleLike}
        >
          {liked ? 'Liked' : 'Like'}
        </button>

        <button
          type="button"
          className="action-btn"
          aria-pressed={verified}
          aria-label={`Verify evidence post by ${post.username}`}
          onClick={handleVerify}
        >
          {verified ? 'Evidence Verified' : 'Verify Evidence'}
        </button>

        <button
          type="button"
          className="action-btn"
          aria-label={`Share evidence post by ${post.username}`}
          onClick={handleShare}
        >
          Share ({shareCount})
        </button>
      </footer>
    </article>
  );
}
