"use client";

import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
};

export type Message = {
  id: string;
  senderId: string;
  content: string;
  sentAt: string;
  isRead: boolean;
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
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const stompClient = useRef<Client | null>(null);

  // Fetch conversations
  const fetchConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/conversations");
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.error("Failed to fetch conversations", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch messages for a conversation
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
      console.error("Failed to fetch messages", error);
    }
  }, []);

  // Send message
  const sendMessage = useCallback((conversationId: string, content: string) => {
    if (stompClient.current?.connected) {
      stompClient.current.publish({
        destination: `/app/chat/${conversationId}`,
        body: content,
      });
    }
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
        sub.unsubscribe();
      }
    };
  }, [conversations]);

  return {
    conversations,
    messages,
    isLoading,
    fetchMessages,
    sendMessage,
  };
}
