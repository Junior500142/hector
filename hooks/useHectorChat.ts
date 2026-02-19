import { useCallback, useEffect, useMemo, useState } from 'react';
import { HectorApiRepository } from '../data/hector.api.repository';
import { HectorManager } from '../application/hector.manager';
import { ChatMessage } from '../domain/chat.types';

export function useHectorChat(sessionId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const manager = useMemo(() => {
    const repository = new HectorApiRepository();
    return new HectorManager(repository);
  }, []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await manager.loadConversation(sessionId);
        setMessages(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [manager, sessionId]);

  const sendText = useCallback(
    async (content: string) => {
      try {
        const { optimistic, response } =
          await manager.sendText(sessionId, content);

        setMessages(prev => [...prev, optimistic]);

        setMessages(prev =>
          prev.map(m =>
            m.id === optimistic.id
              ? { ...m, status: { type: 'sent' } }
              : m
          )
        );

        setMessages(prev => [...prev, response]);
      } catch (err) {
        setError((err as Error).message);
      }
    },
    [manager, sessionId]
  );

  const sendAudio = useCallback(
    async (uri: string) => {
      try {
        const { optimistic, response } =
          await manager.sendAudio(sessionId, uri);

        setMessages(prev => [...prev, optimistic]);

        setMessages(prev =>
          prev.map(m =>
            m.id === optimistic.id
              ? { ...m, status: { type: 'sent' } }
              : m
          )
        );

        setMessages(prev => [...prev, response]);
      } catch (err) {
        setError((err as Error).message);
      }
    },
    [manager, sessionId]
  );

  const clearConversation = useCallback(async () => {
    try {
      await manager.clearConversation(sessionId);
      setMessages([]);
    } catch (err) {
      setError((err as Error).message);
    }
  }, [manager, sessionId]);

  return {
    messages,
    loading,
    error,
    sendText,
    sendAudio,
    clearConversation,
  };
}
