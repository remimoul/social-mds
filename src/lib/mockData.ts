import type { CalendarEvent, Channel, Scoop } from "@/types";

export const MOCK_CHANNELS: Channel[] = [
  {
    id: "general",
    name: "Général",
    description: "Le flux principal pour tout le campus MDS.",
    icon: "🌐",
    activeUsers: 2400,
    bannerColor: "from-blue-600 to-indigo-600",
  },
  {
    id: "bde-mds",
    name: "BDE MDS",
    description: "Toutes les infos sur les soirées, le Gala et les événements.",
    icon: "🎉",
    activeUsers: 1100,
    bannerColor: "from-purple-600 to-pink-600",
  },
  {
    id: "jobs",
    name: "Jobs & Alternance",
    description: "Offres exclusives et conseils pour ta carrière.",
    icon: "💼",
    activeUsers: 850,
    bannerColor: "from-emerald-600 to-teal-600",
  },
  {
    id: "gossip",
    name: "Gossip MDS",
    description: "Ce qui se dit dans les couloirs... Restez anonymes !",
    icon: "🤫",
    activeUsers: 1500,
    bannerColor: "from-orange-600 to-red-600",
  },
  {
    id: "tech",
    name: "Tech & Dev",
    description: "Pour les passionnés de code, Docker et IA.",
    icon: "💻",
    activeUsers: 600,
    bannerColor: "from-slate-700 to-slate-900",
  },
];

export const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: "e1",
    title: "Gala Annuel 2026",
    description:
      "La soirée la plus attendue de l'année. Tenue de soirée exigée !",
    date: "2026-06-15T20:00:00Z",
    location: "Pavillon Baltard, Paris",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000",
    category: "GALA",
    attendees: 450,
  },
  {
    id: "e2",
    title: "Conférence Web3 & IA",
    description: "Comment l'IA transforme le paysage du Web3 en 2026.",
    date: "2026-03-10T14:00:00Z",
    location: "Amphi A, Campus Paris",
    image:
      "https://images.unsplash.com/photo-1591115765373-520b7a217294?auto=format&fit=crop&q=80&w=1000",
    category: "CONFERENCE",
    attendees: 120,
  },
  {
    id: "e3",
    title: "Tournoi E-Sport MDS",
    description:
      "S'affronter sur Valorant et League of Legends pour la gloire du campus.",
    date: "2026-04-05T10:00:00Z",
    location: "Online / Gaming Room",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000",
    category: "SPORTS",
    attendees: 85,
  },
];

export const MOCK_USERS = [
  {
    name: "Julie Design",
    handle: "julie_dsgn",
    avatar: "J",
    role: "B3 Design",
    campus: "Paris",
  },
  {
    name: "Thomas Dev",
    handle: "tom_code",
    avatar: "T",
    role: "M2 Tech",
    campus: "Lyon",
  },
  {
    name: "Emma Marketing",
    handle: "emma_mkt",
    avatar: "E",
    role: "B2 Communication",
    campus: "Bordeaux",
  },
  {
    name: "Lucas Admin",
    handle: "lucas_adm",
    avatar: "L",
    role: "Staff MDS",
    campus: "Paris",
  },
];

export const INITIAL_SCOOPS: Scoop[] = [
  {
    id: "1",
    user: {
      name: "Maxime",
      handle: "max_digital",
      avatar: "M",
      role: "B3 Digital",
      type: "STUDENT",
    },
    content:
      "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️ #MDSLife",
    time: "2m",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    stats: { comments: 1, likes: 48 },
    campus: "Paris",
    channelId: "general",
  },
  {
    id: "2",
    user: {
      name: "Sophie",
      handle: "sophie_dev",
      avatar: "S",
      role: "M1 Tech",
      type: "VIP",
    },
    content:
      "Le TP sur les micro-services m'a achevée... Quelqu'un a compris comment marche l'orchestration Kubernetes ? 🤡 #MDS #TechLife",
    image:
      "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000",
    time: "15m",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    stats: { comments: 0, likes: 89 },
    campus: "Lyon",
    channelId: "tech",
  },
  {
    id: "3",
    user: {
      name: "Marc BDE",
      handle: "marc_bde",
      avatar: "M",
      role: "BDE MDS",
      type: "VIP",
    },
    content:
      "N'oubliez pas de prendre vos places pour le Gala ! 🎟️🔥 Ça va être légendaire.",
    time: "1h",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    stats: { comments: 12, likes: 156 },
    campus: "Toutes les villes",
    channelId: "bde-mds",
  },
];
