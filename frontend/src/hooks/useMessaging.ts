"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { useAuth } from "@/context/AuthContext";
import type {
  Conversation as BackendConversation,
  Message as BackendMessage,
} from "@/types";

// Local UI-friendly message type
export type LocalMessage = {
  id: string;
  senderId: string;
  content: string;
  sentAt: string;
  isRead?: boolean;
};

// Local UI-friendly conversation type
export type LocalConversation = BackendConversation & {
  lastMessage?: {
    content: string;
    sentAt: string;
    isRead: boolean;
    senderId: string;
  };
};

export function useMessaging() {
  const { user, token } = useAuth();
  const [conversations, setConversations] = useState<LocalConversation[]>([]);
  const [messages, setMessages] = useState<Record<string, LocalMessage[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const stompClient = useRef<Client | null>(null);

  const apiUrl =
    process.env.NEXT_PUBLIC_JAVA_BACK_API_URL || "http://localhost:8080";
  const wsUrl = `${apiUrl.replace("http", "ws")}/ws`;

  // Fetch conversations from real API
  const fetchConversations = useCallback(async () => {
    if (!token) return;
    try {
      const response = await fetch(`${apiUrl}/api/conversations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.error("Failed to fetch conversations", error);
    } finally {
      setIsLoading(false);
    }
  }, [token, apiUrl]);

  // Fetch messages for a conversation from real API
  const fetchMessages = useCallback(
    async (conversationId: string) => {
      if (!token) return;
      try {
        const response = await fetch(
          `${apiUrl}/api/conversations/${conversationId}/messages`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (response.ok) {
          const data: BackendMessage[] = await response.json();
          const formattedMessages: LocalMessage[] = data.map((m) => ({
            id: m.id,
            senderId: m.sender.id,
            content: m.content,
            sentAt: new Date(m.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            isRead: true,
          }));

          setMessages((prev) => ({
            ...prev,
            [conversationId]: formattedMessages,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch messages", error);
      }
    },
    [token, apiUrl],
  );

  // Mark conversation as read
  const markAsRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId && c.lastMessage
          ? {
              ...c,
              lastMessage: {
                ...c.lastMessage,
                isRead: true,
              },
            }
          : c,
      ),
    );
  }, []);

  // Send message
  const sendMessage = useCallback(
    (conversationId: string, content: string) => {
      if (!user) return;

      // Optimistic UI update
      const newMessage: LocalMessage = {
        id: `temp-${Date.now()}`,
        senderId: user.id,
        content: content,
        sentAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isRead: false,
      };

      setMessages((prev) => ({
        ...prev,
        [conversationId]: [...(prev[conversationId] || []), newMessage],
      }));

      if (stompClient.current?.connected) {
        stompClient.current.publish({
          destination: `/app/chat/${conversationId}`,
          body: content, // Backend expects simple string as @Payload
        });
      } else {
        // Fallback to REST if WS is down
        fetch(`${apiUrl}/api/conversations/${conversationId}/messages`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content }),
        });
      }
    },
    [user, token, apiUrl],
  );

  // WebSocket setup
  useEffect(() => {
    if (!token) return;
    fetchConversations();

    const client = new Client({
      brokerURL: wsUrl,
      webSocketFactory: () => new SockJS(`${apiUrl}/ws`),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      onConnect: () => {
        console.log("Connected to WebSocket");
        client.subscribe("/user/queue/errors", (message) => {
          console.error("Messaging error:", message.body);
        });
      },
      onStompError: (frame) => {
        console.error("STOMP error", frame);
      },
    });

    client.activate();
    stompClient.current = client;

    return () => {
      client.deactivate();
    };
  }, [fetchConversations, token, apiUrl, wsUrl]);

  // Subscribe to conversation topics
  useEffect(() => {
    if (!stompClient.current?.connected || !user || conversations.length === 0)
      return;

    const subscriptions = conversations.map((conv) => {
      return stompClient.current?.subscribe(
        `/topic/conversation/${conv.id}`,
        (payload) => {
          const newMessage: BackendMessage = JSON.parse(payload.body);

          // Don't duplicate if it's our own message
          if (newMessage.sender.id === user.id) return;

          const formattedMessage: LocalMessage = {
            id: newMessage.id,
            senderId: newMessage.sender.id,
            content: newMessage.content,
            sentAt: new Date(newMessage.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };

          setMessages((prev) => ({
            ...prev,
            [conv.id]: [...(prev[conv.id] || []), formattedMessage],
          }));
        },
      );
    });

    return () => {
      for (const sub of subscriptions) {
        sub?.unsubscribe();
      }
    };
  }, [conversations, user]);

  return {
    conversations,
    messages,
    isLoading,
    fetchMessages,
    sendMessage,
    markAsRead,
  };
}
