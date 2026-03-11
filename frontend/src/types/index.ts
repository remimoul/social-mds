export type UserRole = "SIMPLE" | "VIP" | "ADMIN";

export type Badge = {
  id: string;
  name: string;
  iconUrl: string;
  description: string;
};

export type User = {
  id: string;
  email: string;
  displayName: string;
  handle: string;
  role: UserRole;
  roleDisplay?: string;
  campus?: string;
  bio?: string;
  avatarUrl?: string;
  viewCount: number;
  badges?: Badge[];
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: string;
  author: User;
  content: string;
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
  author: User;
  content: string;
  imageUrl?: string;
  channelId?: string;
  ipAddress?: string;
  status: "VISIBLE" | "PENDING_MODERATION" | "REJECTED";
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  // Mocked for UI if not in DB yet
  hasLiked?: boolean;
  likesCount?: number;
  commentsCount?: number;
};

export type Message = {
  id: string;
  conversation: Conversation;
  sender: User;
  content: string;
  ipAddress?: string;
  status: "VISIBLE" | "PENDING_MODERATION";
  createdAt: string;
};

export type Conversation = {
  id: string;
  participants: User[];
  createdAt: string;
  updatedAt: string;
};
