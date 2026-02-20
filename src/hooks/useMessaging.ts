"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { CONVERSATIONS, MESSAGES } from "@/lib/mock-data";

export type User = {
  id: string;
  name: string;
  avatar: string;
  role: string;
  handle?: string;
  campus?: string;
};

export type Message = {
  id: string;
  senderId: string;
  content: string;
  sentAt: string;
  isRead?: boolean;
};

export type Conversation = {
  id: string;
  participants: User[];
  lastMessage: {
    content: string;
    sentAt: string;
    isRead: boolean;
    senderId: string;
  };
};

export function useMessaging() {
  const [conversations, setConversations] = useState<Conversation[]>(
    CONVERSATIONS as unknown as Conversation[],
  );
  const [messages, setMessages] = useState<Record<string, Message[]>>(
    MESSAGES as unknown as Record<string, Message[]>,
  );
  const [isLoading, setIsLoading] = useState(false);
  const stompClient = useRef<Client | null>(null);

  // Fetch conversations (keep as backup for real API)
  const fetchConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/conversations");
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.log("Using mock data for conversations");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch messages for a conversation (keep as backup)
  const fetchMessages = useCallback(async (conversationId: string) => {
    try {
      const response = await fetch(
        `/api/conversations/${conversationId}/messages`,
      );
      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => ({
          ...prev,
          [conversationId]: data,
        }));
      }
    } catch (error) {
      console.log("Using mock data for messages");
    }
  }, []);

  // Mark conversation as read
  const markAsRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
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
  const sendMessage = useCallback((conversationId: string, content: string) => {
    // Add message locally for immediate feedback (Mock)
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: "1", // Current user ID
      content: content,
      sentAt: "À l'instant",
      isRead: false,
    };

    setMessages((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMessage],
    }));

    // Update last message in conversation list
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: {
                content: content,
                sentAt: "À l'instant",
                isRead: true,
                senderId: "1",
              },
            }
          : c,
      ),
    );

    if (stompClient.current?.connected) {
      stompClient.current.publish({
        destination: `/app/chat/${conversationId}`,
        body: content,
      });
    }
  }, []);

  // Delete conversation
  const deleteConversation = useCallback((conversationId: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== conversationId));
    setMessages((prev) => {
      const newMessages = { ...prev };
      delete newMessages[conversationId];
      return newMessages;
    });
  }, []);

  // Delete message
  const deleteMessage = useCallback((conversationId: string, messageId: string) => {
    setMessages((prev) => ({
      ...prev,
      [conversationId]: prev[conversationId].filter((m) => m.id !== messageId),
    }));
  }, []);

  // WebSocket setup
  useEffect(() => {
    fetchConversations();

    const client = new Client({
      webSocketFactory: () => new SockJS("/ws"),
      onConnect: () => {
        console.log("Connected to WebSocket");
        // Subscribe to user-specific error queue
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
  }, [fetchConversations]);

  // Subscribe to conversation topics when they change or are loaded
  useEffect(() => {
    if (!stompClient.current?.connected) return;

    const subscriptions = conversations.map((conv) => {
      return stompClient.current?.subscribe(
        `/topic/conversation/${conv.id}`,
        (payload) => {
          const newMessage: Message = JSON.parse(payload.body);

          // Update messages list
          setMessages((prev) => ({
            ...prev,
            [conv.id]: [...(prev[conv.id] || []), newMessage],
          }));

          // Update last message in conversation list
          setConversations((prev) =>
            prev.map((c) =>
              c.id === conv.id
                ? {
                    ...c,
                    lastMessage: {
                      content: newMessage.content,
                      sentAt: newMessage.sentAt,
                      isRead: false,
                      senderId: newMessage.senderId,
                    },
                  }
                : c,
            ),
          );
        },
      );
    });

    return () => {
      for (const sub of subscriptions) {
        if (sub) sub.unsubscribe();
      }
    };
  }, [conversations]);

  return {
    conversations,
    messages,
    isLoading,
    fetchMessages,
    sendMessage,
    markAsRead,
    deleteConversation,
    deleteMessage,
  };
}
