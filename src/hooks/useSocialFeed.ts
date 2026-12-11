import { useCallback, useEffect, useState } from 'react';
import Pusher from 'pusher-js';
import { PostSchema, type Post } from '../types/post';

export interface PusherChannelLike {
  bind(event: string, cb: (rawDoc: unknown) => void): void;
  unbind_all(): void;
}

export interface PusherClientLike {
  subscribe(channelName: string): PusherChannelLike;
  unsubscribe(channelName: string): void;
  disconnect(): void;
}

function createDefaultPusherClient(): PusherClientLike | null {
  const key = import.meta.env.VITE_PUSHER_KEY?.trim();
  const cluster = import.meta.env.VITE_PUSHER_CLUSTER?.trim();
  if (!key || !cluster) return null;
  return new Pusher(key, { cluster });
}

export function useSocialFeed(
  initialPosts: Post[],
  createClient?: () => PusherClientLike
) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  useEffect(() => {
    const pusher = createClient ? createClient() : createDefaultPusherClient();
    if (!pusher) return undefined;

    const channel = pusher.subscribe('posts');
    channel.bind('inserted', (rawDoc: unknown) => {
      const parsed = PostSchema.safeParse(rawDoc);
      if (!parsed.success) return;
      const doc = parsed.data;
      setPosts((prev) => (prev.some((p) => p._id === doc._id) ? prev : [doc, ...prev]));
    });

    return () => {
      channel.unbind_all();
      pusher.unsubscribe('posts');
      pusher.disconnect();
    };
  }, [createClient]);

  const prependLocalPost = useCallback((post: Post) => {
    setPosts((prev) => (prev.some((p) => p._id === post._id) ? prev : [post, ...prev]));
  }, []);

  return { posts, prependLocalPost };
}
