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
      content: "Oui et toi ? Je galère un peu sur le TP.",
      sentAt: "10:35",
    },
    {
      id: "m4",
      senderId: "2",
      content: "Tu as fini le TP de Kubernetes ?",
      sentAt: "10:45",
    },
  ],
  conv2: [
    {
      id: "m5",
      senderId: "3",
      content: "Salut l'équipe ! Les places pour le gala sont en vente !",
      sentAt: "Hier",
    },
  ],
};
