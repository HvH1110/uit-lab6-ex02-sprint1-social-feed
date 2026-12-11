import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useSocialFeed, type PusherClientLike } from '../hooks/useSocialFeed';
import type { Post } from '../types/post';

const INITIAL_POST: Post = {
  _id: 'post-001',
  authorUid: 'uid-tanvuu',
  username: 'TanVuu',
  caption: 'Original match replay timestamp log',
  mediaUrl: 'https://cdn.example.com/evidence/replay-1.jpg',
  createdAt: '2026-12-11T05:00:00.000Z',
};

function createMockPusher() {
  let handler: ((rawDoc: unknown) => void) | null = null;
  const channel = {
    bind: vi.fn((event: string, cb: (rawDoc: unknown) => void) => {
      if (event === 'inserted') handler = cb;
    }),
    unbind_all: vi.fn(),
  };
  const client: PusherClientLike = {
    subscribe: vi.fn(() => channel),
    unsubscribe: vi.fn(),
    disconnect: vi.fn(),
  };

  return {
    client,
    channel,
    emitInserted: (payload: unknown) => handler?.(payload),
  };
}

describe('Exercise 0.2 + Sprint 1 — useSocialFeed Pusher delta sync', () => {
  it('prepends valid incoming posts, deduplicates by _id, and ignores invalid payloads without refetching', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const mock = createMockPusher();

    const { result } = renderHook(() =>
      useSocialFeed([INITIAL_POST], () => mock.client)
    );

    expect(mock.client.subscribe).toHaveBeenCalledWith('posts');

    const newPost: Post = {
      _id: 'post-002',
      authorUid: 'uid-himass',
      username: 'Himass',
      caption: 'Verified POV audio clip',
      mediaUrl: 'https://cdn.example.com/evidence/pov-2.png',
      createdAt: '2026-12-11T05:30:00.000Z',
    };

    act(() => {
      mock.emitInserted(newPost);
      // Duplicate _id should be ignored
      mock.emitInserted(newPost);
      // Malformed payload should be ignored
      mock.emitInserted({ _id: 123, broken: true });
    });

    expect(result.current.posts.map((p) => p._id)).toEqual(['post-002', 'post-001']);
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('unbinds all channel listeners, unsubscribes, and disconnects on unmount', () => {
    const mock = createMockPusher();
    const { unmount } = renderHook(() =>
      useSocialFeed([INITIAL_POST], () => mock.client)
    );

    unmount();

    expect(mock.channel.unbind_all).toHaveBeenCalledTimes(1);
    expect(mock.client.unsubscribe).toHaveBeenCalledWith('posts');
    expect(mock.client.disconnect).toHaveBeenCalledTimes(1);
  });
});
