import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const clara: User = {
  id: "u-3",
  username: "clara",
  displayName: "Clara Dupont",
  avatarUrl: "",
  bio: "Passionnée de design et de développement.",
};

export const users: User[] = [alice, bob, clara];

export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    likedByMe: true,
    comments: 3,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    likedByMe: false,
    comments: 0,
  },
  {
    id: "p-3",
    kind: "text",
    author: clara,
    content: "Un nouveau projet React commence aujourd'hui !",
    createdAt: "2026-12-14T09:30:00Z",
    likes: 15,
    likedByMe: false,
    comments: 2,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "TypeScript permet de mieux structurer nos applications.",
    createdAt: "2026-12-14T10:00:00Z",
    likes: 28,
    likedByMe: false,
    comments: 5,
  },
  {
    id: "p-5",
    kind: "text",
    author: bob,
    content: "La pratique quotidienne est essentielle pour progresser.",
    createdAt: "2026-12-14T10:30:00Z",
    likes: 19,
    likedByMe: false,
    comments: 4,
  },
  {
    id: "p-6",
    kind: "image",
    author: clara,
    content: "Voici un aperçu de mon espace de développement !",
    imageUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    createdAt: "2026-12-14T11:00:00Z",
    likes: 35,
    likedByMe: false,
    comments: 6,
  },
];