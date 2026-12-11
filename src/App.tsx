import { useMemo, useState } from 'react';
import { EvidenceUploadForm } from './components/EvidenceUploadForm';
import { PostStream } from './components/PostStream';
import { StoriesStrip } from './components/StoriesStrip';
import { SEED_POSTS, SEED_STORIES } from './data/seedFeed';
import { useSocialFeed } from './hooks/useSocialFeed';
import type { Post } from './types/post';

export default function App() {
  const { posts, prependLocalPost } = useSocialFeed(SEED_POSTS);
  const [selectedPlayer, setSelectedPlayer] = useState<string>('All');

  const visiblePosts = useMemo(() => {
    if (selectedPlayer === 'All') return posts;
    return posts.filter(
      (p) => p.username.toLowerCase() === selectedPlayer.toLowerCase()
    );
  }, [posts, selectedPlayer]);

  const handleSubmitFormData = (_formData: FormData, previewPost: Post) => {
    prependLocalPost(previewPost);
  };

  return (
    <div className="feed-shell">
      <header className="feed-topbar">
        <div>
          <span className="campaign-pill">#JusticeForHimassTanVuu</span>
          <h1>Social Evidence Feed</h1>
        </div>
        <p className="feed-subtitle">
          React 19 · Strict TypeScript + Zod · Native FormData · Pusher Delta Sync
        </p>
      </header>

      <main className="feed-main">
        <StoriesStrip
          stories={SEED_STORIES}
          selectedPlayer={selectedPlayer}
          onSelectPlayer={setSelectedPlayer}
        />
        <EvidenceUploadForm onSubmitFormData={handleSubmitFormData} />
        <PostStream posts={visiblePosts} />
      </main>
    </div>
  );
}
