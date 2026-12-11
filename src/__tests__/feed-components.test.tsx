import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StoriesStrip } from '../components/StoriesStrip';
import { EvidenceUploadForm } from '../components/EvidenceUploadForm';
import { PostStream } from '../components/PostStream';
import type { Post, StoryProps } from '../types/post';

const SAMPLE_STORIES: StoryProps[] = [
  {
    id: 'story-himass',
    player: 'Himass',
    tag: '#JusticeForHimassTanVuu',
    summary: 'Handcam frame sync verified',
    timestamp: '2026-12-11T06:00:00.000Z',
    severity: 'verified',
  },
  {
    id: 'story-tanvuu',
    player: 'TanVuu',
    tag: '#MatchLog',
    summary: 'Server packet telemetry archived',
    timestamp: '2026-12-11T06:15:00.000Z',
    severity: 'critical',
  },
];

const SAMPLE_POSTS: Post[] = [
  {
    _id: 'ev-101',
    authorUid: 'uid-himass',
    username: 'Himass',
    caption: 'Round 7 crosshair telemetry evidence',
    mediaUrl: 'https://cdn.example.com/evidence/round7.webp',
    createdAt: '2026-12-11T06:10:00.000Z',
  },
];

describe('Exercise 0.2 + Sprint 1 — Social Evidence Feed Components', () => {
  it('renders StoriesStrip and notifies selection via accessible buttons', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <StoriesStrip
        stories={SAMPLE_STORIES}
        selectedPlayer="All"
        onSelectPlayer={onSelect}
      />
    );

    const himassBtn = screen.getByRole('button', { name: /Himass/i });
    await user.click(himassBtn);
    expect(onSelect).toHaveBeenCalledWith('Himass');
  });

  it('builds a native FormData instance on EvidenceUploadForm submit', async () => {
    const user = userEvent.setup();
    const onSubmitFormData = vi.fn();

    render(<EvidenceUploadForm onSubmitFormData={onSubmitFormData} />);

    await user.type(screen.getByLabelText(/reporter handle/i), 'AnalystUIT');
    await user.type(
      screen.getByLabelText(/evidence caption/i),
      'Frame 412 shows zero recoil anomaly'
    );
    const file = new File([new Uint8Array([0xff, 0xd8, 0xff])], 'proof.jpg', {
      type: 'image/jpeg',
    });
    await user.upload(screen.getByLabelText(/evidence image/i), file);

    await user.click(screen.getByRole('button', { name: /publish evidence/i }));

    expect(onSubmitFormData).toHaveBeenCalledTimes(1);
    const [submittedFd, previewPost] = onSubmitFormData.mock.calls[0] ?? [];
    expect(submittedFd).toBeInstanceOf(FormData);
    expect((submittedFd as FormData).get('username')).toBe('AnalystUIT');
    expect((submittedFd as FormData).get('caption')).toBe(
      'Frame 412 shows zero recoil anomaly'
    );
    expect((previewPost as Post).username).toBe('AnalystUIT');
  });

  it('renders PostStream with semantic button actions and aria-pressed state', async () => {
    const user = userEvent.setup();
    const { container } = render(<PostStream posts={SAMPLE_POSTS} />);

    expect(container.querySelector('div.post__option')).toBeNull();
    expect(container.querySelector('article.evidence-card')).not.toBeNull();

    const likeBtn = screen.getByRole('button', { name: /like evidence post by himass/i });
    const verifyBtn = screen.getByRole('button', { name: /verify evidence post by himass/i });
    const shareBtn = screen.getByRole('button', { name: /share evidence post by himass/i });

    expect(likeBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(likeBtn);
    expect(likeBtn).toHaveAttribute('aria-pressed', 'true');

    expect(verifyBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(verifyBtn);
    expect(verifyBtn).toHaveAttribute('aria-pressed', 'true');

    await user.click(shareBtn);
    expect(shareBtn).toHaveTextContent(/1/);
  });
});
