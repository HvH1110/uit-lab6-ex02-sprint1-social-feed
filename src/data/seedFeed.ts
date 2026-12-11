import type { Post, StoryProps } from '../types/post';

export const SEED_STORIES: StoryProps[] = [
  {
    id: 'story-himass',
    player: 'Himass',
    tag: '#JusticeForHimassTanVuu',
    summary: 'Handcam 60fps synchronization & mouse polling log verified',
    timestamp: '2026-12-11T05:45:00.000Z',
    severity: 'verified',
  },
  {
    id: 'story-tanvuu',
    player: 'TanVuu',
    tag: '#MatchTelemetry',
    summary: 'Game 3 server tick packet archive uploaded for tribunal',
    timestamp: '2026-12-11T05:55:00.000Z',
    severity: 'critical',
  },
  {
    id: 'story-tribunal',
    player: 'TribunalMod',
    tag: '#AuditLog',
    summary: 'Moderator checksum verification complete (SHA-256)',
    timestamp: '2026-12-11T06:05:00.000Z',
    severity: 'log',
  },
];

export const SEED_POSTS: Post[] = [
  {
    _id: 'evidence-himass-001',
    authorUid: 'uid-himass',
    username: 'Himass',
    caption: 'Round 7 handcam overlay confirming natural wrist recoil compensation.',
    mediaUrl:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><rect width="640" height="320" fill="#0f172a"/><text x="32" y="160" fill="#38bdf8" font-family="sans-serif" font-size="22">Himass Handcam Telemetry — Round 7</text></svg>'
      ),
    createdAt: '2026-12-11T05:30:00.000Z',
  },
  {
    _id: 'evidence-tanvuu-002',
    authorUid: 'uid-tanvuu',
    username: 'TanVuu',
    caption: 'Packet capture delta proving zero third-party memory hooks during scrim.',
    mediaUrl:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><rect width="640" height="320" fill="#1e293b"/><text x="32" y="160" fill="#34d399" font-family="sans-serif" font-size="22">TanVuu Scrim Telemetry — Verified</text></svg>'
      ),
    createdAt: '2026-12-11T05:15:00.000Z',
  },
];
