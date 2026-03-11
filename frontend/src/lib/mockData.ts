import type { CalendarEvent, Channel, Scoop, User } from "@/types";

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
    id: "e0",
    title: "Afterwork Rentrée 2025",
    description: "Soirée de rentrée pour faire connaissance avec les promos.",
    date: "2025-09-12T19:00:00Z",
    location: "Le Perchoir, Paris",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1000",
    category: "BDE",
    attendees: 320,
  },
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

export const MOCK_USERS: User[] = [
  {
    id: "1",
    email: "maxime@mydigitalschool.com",
    displayName: "Maxime FONTAINE",
    handle: "@max_digital",
    avatarUrl: "https://ui-avatars.com/api/?name=Maxime+Fontaine",
    role: "SIMPLE",
    roleDisplay: "B3 Digital",
    campus: "Paris",
    bio: "Passionné par le web et les nouvelles technologies. En recherche d'alternance pour mon M1 !",
    viewCount: 120,
    createdAt: "2026-01-12T10:00:00Z",
    updatedAt: "2026-01-12T10:00:00Z",
    badges: [
      {
        id: "b1",
        name: "Pionnier",
        iconUrl: "Zap",
        description: "Membre de la première heure",
      },
    ],
  },
  {
    id: "2",
    email: "sophie@mydigitalschool.com",
    displayName: "Sophie BERTRAND",
    handle: "@sophie_dev",
    avatarUrl: "https://ui-avatars.com/api/?name=Sophie+Bertrand",
    role: "VIP",
    roleDisplay: "M1 Tech",
    campus: "Lyon",
    bio: "Intervenante Tech & Dev. J'aime partager mes découvertes sur Kubernetes et Docker.",
    viewCount: 450,
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-01-15T10:00:00Z",
    badges: [
      {
        id: "b3",
        name: "VIP",
        iconUrl: "Star",
        description: "Membre VIP / Intervenant",
      },
    ],
  },
  {
    id: "4",
    email: "alain@mydigitalschool.com",
    displayName: "Alain MARQUAND",
    handle: "@alain_mod",
    avatarUrl: "https://ui-avatars.com/api/?name=Alain+Marquand",
    role: "ADMIN",
    roleDisplay: "Admin",
    campus: "Paris",
    bio: "Modérateur principal de MyDigitalScoop. Ici pour veiller au grain !",
    viewCount: 890,
    createdAt: "2026-01-10T10:00:00Z",
    updatedAt: "2026-01-10T10:00:00Z",
    badges: [
      {
        id: "b5",
        name: "Staff",
        iconUrl: "Shield",
        description: "Administrateur MyDigitalSchool",
      },
    ],
  },
];

export const INITIAL_SCOOPS: Scoop[] = [
  {
    id: "1",
    author: MOCK_USERS[0],
    content:
      "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️ #MDSLife",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    updatedAt: new Date(Date.now() - 120000).toISOString(),
    viewCount: 1240,
    likesCount: 48,
    commentsCount: 1,
    status: "VISIBLE",
    channelId: "general",
  },
  {
    id: "2",
    author: MOCK_USERS[1],
    content:
      "Le TP sur les micro-services m'a achevée... Quelqu'un a compris comment marche l'orchestration Kubernetes ? 🤡 #MDS #TechLife",
    imageUrl:
      "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    updatedAt: new Date(Date.now() - 900000).toISOString(),
    viewCount: 3500,
    likesCount: 89,
    commentsCount: 0,
    status: "VISIBLE",
    channelId: "tech",
  },
];
