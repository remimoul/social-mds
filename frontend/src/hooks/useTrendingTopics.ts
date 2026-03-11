"use client";

import { useEffect, useState } from "react";

export type TopicStat = {
  topic: string;
  count: number;
  trend: "UP" | "DOWN" | "STABLE";
};

export function useTrendingTopics() {
  const [topics, setTopics] = useState<TopicStat[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
        const response = await fetch(`${apiUrl}/api/stats/trending`);
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setTopics(data);
      } catch (_err) {
        // Fallback to empty if you want to see the "Warm message"
        // setTopics([]);

        // Default mock for development visibility
        setTopics([
          { topic: "MDSLife", count: 1240, trend: "UP" },
          { topic: "Gala2026", count: 856, trend: "STABLE" },
          { topic: "TP_Docker", count: 432, trend: "UP" },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopics();
  }, []);

  return { topics, isLoading };
}
