import { describe, expect, it } from 'vitest';
import { PostSchema } from '../types/post';

describe('Exercise 0.2 + Sprint 1 — Zod PostSchema contract', () => {
  it('parses valid evidence post payloads', () => {
    const parsed = PostSchema.safeParse({
      _id: 'post-himass-001',
      authorUid: 'uid-himass',
      username: 'HimassOfficial',
      caption: 'Handcam frame-by-frame telemetry log from Game 3',
      mediaUrl: 'https://cdn.example.com/evidence/game3-frame.webp',
      createdAt: '2026-12-11T06:00:00.000Z',
    });
    expect(parsed.success).toBe(true);
  });

  it('rejects non-URL mediaUrl or invalid ISO datetime', () => {
    const bad = PostSchema.safeParse({
      _id: 'post-bad',
      authorUid: 'uid-1',
      username: 'tester',
      caption: 'Invalid media url',
      mediaUrl: 'not-a-valid-url',
      createdAt: 'yesterday',
    });
    expect(bad.success).toBe(false);
  });
});
