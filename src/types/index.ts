export type UserRole = "STUDENT" | "VIP" | "ADMIN";

export type Badge = {
  id: string;
  name: string;
  icon: string; // Lucide icon name or emoji
  description: string;
  color: string;
};

export type User = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  role: string; // Display role like "B3 Digital"
  type: UserRole; // Internal role for logic
  email: string;
  campus: string;
  bio?: string;
  badges?: Badge[];
};

export type Comment = {
  id: string;
  author: string;
  role: string;
  content: string;
  time: string; // Deprecated
  createdAt: string;
};

export type Channel = {
  id: string;
  name: string;
  description: string;
  icon: string;
  activeUsers: number;
  bannerColor: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
  category: "GALA" | "BDE" | "CONFERENCE" | "SPORTS";
  attendees: number;
};

export type Scoop = {
  id: string;
  user: {
    name: string;
    handle: string;
    avatar: string;
    role: string;
    type: UserRole;
  };
  content: string;
  time: string; // Deprecated, use createdAt
  createdAt: string;
  stats: {
    comments: number;
    likes: number;
    views?: number;
  };
  campus: string;
  image?: string;
  hasLiked?: boolean;
  channelId?: string;
};
