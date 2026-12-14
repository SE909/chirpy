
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

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    author: clara,
    content: "Un nouveau projet React commence aujourd'hui !",
    createdAt: "2026-12-14T09:30:00Z",
    likes: 15,
    comments: 2,
  },
  {
    id: "p-4",
    author: alice,
    content: "TypeScript permet de mieux structurer nos applications.",
    createdAt: "2026-12-14T10:00:00Z",
    likes: 28,
    comments: 5,
  },
  {
    id: "p-5",
    author: bob,
    content: "La pratique quotidienne est essentielle pour progresser.",
    createdAt: "2026-12-14T10:30:00Z",
    likes: 19,
    comments: 4,
  },
];
