import type { CalendarEvent, Channel, Scoop, User, UserRole } from "@/types";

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

export const MOCK_USERS: (User & { type: UserRole })[] = [
  {
    id: "1",
    name: "Maxime FONTAINE",
    handle: "max_digital",
    avatar: "M",
    role: "B3 Digital",
    type: "STUDENT",
    email: "maxime@mydigitalschool.com",
    campus: "Paris",
    bio: "Passionné par le web et les nouvelles technologies. En recherche d'alternance pour mon M1 !",
    badges: [
      {
        id: "b1",
        name: "Pionnier",
        icon: "Zap",
        description: "Membre de la première heure",
        color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      },
      {
        id: "b2",
        name: "Scooper",
        icon: "Award",
        description: "A posté son premier scoop",
        color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      },
    ],
  },
  {
    id: "2",
    name: "Sophie BERTRAND",
    handle: "sophie_dev",
    avatar: "S",
    role: "M1 Tech",
    type: "VIP",
    email: "sophie@mydigitalschool.com",
    campus: "Lyon",
    bio: "Intervenante Tech & Dev. J'aime partager mes découvertes sur Kubernetes et Docker.",
    badges: [
      {
        id: "b3",
        name: "VIP",
        icon: "Star",
        description: "Membre VIP / Intervenant",
        color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      },
      {
        id: "b4",
        name: "Expert",
        icon: "Shield",
        description: "Reconnue pour son expertise tech",
        color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      },
    ],
  },
  {
    id: "4",
    name: "Alain MARQUAND",
    handle: "alain_mod",
    avatar: "A",
    role: "Admin",
    type: "ADMIN",
    email: "alain@mydigitalschool.com",
    campus: "Paris",
    bio: "Modérateur principal de MyDigitalScoop. Ici pour veiller au grain !",
    badges: [
      {
        id: "b5",
        name: "MDS Staff",
        icon: "Shield",
        description: "Administrateur MyDigitalSchool",
        color: "bg-red-500/10 text-red-500 border-red-500/20",
      },
    ],
  },
  {
    id: "u1",
    name: "Rémi MOUL",
    handle: "remi_moul",
    avatar: "R",
    role: "B3 Digital",
    type: "STUDENT",
    email: "remi.m@mds.fr",
    campus: "Paris",
    bio: "Étudiant à MyDigitalSchool Paris. J'adore le café et le code !",
    badges: [
      {
        id: "b1",
        name: "Pionnier",
        icon: "Zap",
        description: "Membre de la première heure",
        color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      },
    ],
  },
];

export const INITIAL_SCOOPS: Scoop[] = [
  {
    id: "1",
    user: {
      name: MOCK_USERS[0].name,
      handle: MOCK_USERS[0].handle,
      avatar: MOCK_USERS[0].avatar,
      role: MOCK_USERS[0].role,
      type: MOCK_USERS[0].type,
    },
    content:
      "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️ #MDSLife",
    time: "2m",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    stats: { comments: 1, likes: 48, views: 1240 },
    campus: "Paris",
    channelId: "general",
  },
  {
    id: "2",
    user: {
      name: MOCK_USERS[1].name,
      handle: MOCK_USERS[1].handle,
      avatar: MOCK_USERS[1].avatar,
      role: MOCK_USERS[1].role,
      type: MOCK_USERS[1].type,
    },
    content:
      "Le TP sur les micro-services m'a achevée... Quelqu'un a compris comment marche l'orchestration Kubernetes ? 🤡 #MDS #TechLife",
    image:
      "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000",
    time: "15m",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    stats: { comments: 0, likes: 89, views: 3500 },
    campus: "Lyon",
    channelId: "tech",
  },
  {
    id: "3",
    user: {
      name: "Marc DUPONT",
      handle: "marc_bde",
      avatar: "M",
      role: "BDE MDS",
      type: "VIP",
    },
    content:
      "N'oubliez pas de prendre vos places pour le Gala ! 🎟️🔥 Ça va être légendaire.",
    time: "1h",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    stats: { comments: 12, likes: 156, views: 5800 },
    campus: "Toutes les villes",
    channelId: "bde-mds",
  },
];
