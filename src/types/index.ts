export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt?: string;
  avatarUrl?: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  favoritedByMe?: boolean;
}
