"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { useAuth } from "@/context/AuthContext";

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
  const { user, token } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const stompClient = useRef<Client | null>(null);

  // Fetch conversations from real API
  const fetchConversations = useCallback(async () => {
    if (!token) return;
    try {
      const response = await fetch("http://localhost:8080/api/conversations", {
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
  }, [token]);

  // Fetch messages for a conversation from real API
  const fetchMessages = useCallback(
    async (conversationId: string) => {
      if (!token) return;
      try {
        const response = await fetch(
          `http://localhost:8080/api/conversations/${conversationId}/messages`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (response.ok) {
          const data = await response.json();
          setMessages((prev) => ({
            ...prev,
            [conversationId]: data,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch messages", error);
      }
    },
    [token],
  );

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
  const sendMessage = useCallback(
    (conversationId: string, content: string) => {
      if (!user) return;

      // Add message locally for immediate feedback (optimistic UI)
      const newMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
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
          body: content,
        });
      }
    },
    [user],
  );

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
    if (!token) return;
    fetchConversations();

    const client = new Client({
      brokerURL: "ws://localhost:8080/ws",
      webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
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
  }, [fetchConversations, token]);

  // Subscribe to conversation topics
  useEffect(() => {
    if (!stompClient.current?.connected || !user) return;

    const subscriptions = conversations.map((conv) => {
      return stompClient.current?.subscribe(
        `/topic/conversation/${conv.id}`,
        (payload) => {
          const newMessage = JSON.parse(payload.body);

          // Don't add if it's our own message (already added via optimistic UI)
          if (newMessage.sender.id === user.id) return;

          const formattedMessage: Message = {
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

          setConversations((prev) =>
            prev.map((c) =>
              c.id === conv.id
                ? {
                    ...c,
                    lastMessage: {
                      content: formattedMessage.content,
                      sentAt: formattedMessage.sentAt,
                      isRead: false,
                      senderId: formattedMessage.senderId,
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
    deleteConversation,
    deleteMessage,
  };
}
