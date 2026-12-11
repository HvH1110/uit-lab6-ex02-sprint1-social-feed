import type { StoryProps } from '../types/post';

export interface StoriesStripProps {
  stories: StoryProps[];
  selectedPlayer: string;
  onSelectPlayer: (player: string) => void;
}

export function StoriesStrip({
  stories,
  selectedPlayer,
  onSelectPlayer,
}: StoriesStripProps) {
  return (
    <section className="stories-strip" aria-label="Real-time player incident logs">
      <div className="stories-header">
        <h2>Incident Stories</h2>
        <button
          type="button"
          className="story-filter-reset"
          aria-pressed={selectedPlayer === 'All'}
          onClick={() => onSelectPlayer('All')}
        >
          All ({stories.length})
        </button>
      </div>
      <div className="stories-track">
        {stories.map((story) => {
          const isSelected = selectedPlayer === story.player;
          return (
            <button
              key={story.id}
              type="button"
              className={`story-card story-card--${story.severity}`}
              aria-pressed={isSelected}
              aria-label={`${story.player}: ${story.summary}`}
              onClick={() => onSelectPlayer(isSelected ? 'All' : story.player)}
            >
              <span className="story-tag">{story.tag}</span>
              <strong>{story.player}</strong>
              <span className="story-summary">{story.summary}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
