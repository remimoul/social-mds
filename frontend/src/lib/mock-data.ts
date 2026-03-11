export const USERS = [
  {
    id: "1",
    name: "Maxime",
    handle: "max_digital",
    avatar: "M",
    role: "B3 Digital",
    campus: "Paris",
  },
  {
    id: "2",
    name: "Sophie",
    handle: "sophie_dev",
    avatar: "S",
    role: "M1 Tech",
    campus: "Lyon",
  },
  {
    id: "3",
    name: "BDE MDS",
    handle: "bde_official",
    avatar: "B",
    role: "Staff",
    campus: "Nantes",
  },
  {
    id: "4",
    name: "Alain",
    handle: "alain_mod",
    avatar: "A",
    role: "Admin",
    campus: "Paris",
  },
  {
    id: "5",
    name: "Julie",
    handle: "julie_design",
    avatar: "J",
    role: "B2 Design",
    campus: "Bordeaux",
  },
  {
    id: "6",
    name: "Lucas",
    handle: "lucas_data",
    avatar: "L",
    role: "M2 Data",
    campus: "Paris",
  },
];

export const CONVERSATIONS = [
  {
    id: "conv1",
    participants: [USERS[0], USERS[1]],
    lastMessage: {
      content: "Tu as fini le TP de Kubernetes ?",
      sentAt: "10:45",
      isRead: false,
      senderId: "2",
    },
  },
  {
    id: "conv2",
    participants: [USERS[0], USERS[2]],
    lastMessage: {
      content: "Les places pour le gala sont en vente !",
      sentAt: "Hier",
      isRead: true,
      senderId: "3",
    },
  },
  {
    id: "conv3",
    participants: [USERS[0], USERS[4]],
    lastMessage: {
      content: "Je t'envoie le figma du projet demain.",
      sentAt: "14:20",
      isRead: true,
      senderId: "5",
    },
  },
  {
    id: "conv4",
    participants: [USERS[0], USERS[5]],
    lastMessage: {
      content: "On se capte à la cafét' à 16h ?",
      sentAt: "Il y a 5 min",
      isRead: false,
      senderId: "6",
    },
  },
];

export const MESSAGES = {
  conv1: [
    { id: "m1", senderId: "1", content: "Hello Sophie !", sentAt: "10:30" },
    {
      id: "m2",
      senderId: "2",
      content: "Salut Maxime ! Ça va ?",
      sentAt: "10:32",
    },
    {
      id: "m3",
      senderId: "1",
      content: "Oui et toi ? Je galère un peu sur le TP de Kubernetes.",
      sentAt: "10:35",
    },
    {
      id: "m4",
      senderId: "2",
      content: "C'est vrai qu'il est costaud. Tu bloques sur quelle partie ?",
      sentAt: "10:38",
    },
    {
      id: "m5",
      senderId: "1",
      content:
        "Le déploiement des pods avec Helm, je comprends pas l'erreur de config.",
      sentAt: "10:40",
    },
    {
      id: "m6",
      senderId: "2",
      content: "Tu as fini le TP de Kubernetes ?",
      sentAt: "10:45",
    },
  ],
  conv2: [
    {
      id: "m7",
      senderId: "3",
      content: "Salut l'équipe ! Les places pour le gala sont en vente !",
      sentAt: "Hier",
    },
    {
      id: "m8",
      senderId: "1",
      content: "Trop cool ! C'est combien la place ?",
      sentAt: "Hier",
    },
    {
      id: "m9",
      senderId: "3",
      content: "15€ en early bird, dépêchez-vous !",
      sentAt: "Hier",
    },
  ],
  conv3: [
    {
      id: "m10",
      senderId: "5",
      content: "Coucou Maxime ! J'ai avancé sur les maquettes de l'app.",
      sentAt: "14:15",
    },
    {
      id: "m11",
      senderId: "1",
      content: "Super Julie ! Hâte de voir ça.",
      sentAt: "14:18",
    },
    {
      id: "m12",
      senderId: "5",
      content: "Je t'envoie le figma du projet demain.",
      sentAt: "14:20",
    },
  ],
  conv4: [
    {
      id: "m13",
      senderId: "6",
      content: "Hey ! T'as vu les résultats du partiel de Data ?",
      sentAt: "Il y a 10 min",
    },
    {
      id: "m14",
      senderId: "1",
      content: "Non pas encore, c'est sorti ?",
      sentAt: "Il y a 8 min",
    },
    {
      id: "m15",
      senderId: "6",
      content:
        "Ouais, tout le monde a validé visiblement. On se capte à la cafét' à 16h ?",
      sentAt: "Il y a 5 min",
    },
  ],
};
