
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface PostBase {
  id: string;
  author: User;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  comments: number;
}

export type Post =
  | (PostBase & {
      kind: "text";
      content: string;
      imageUrl?: never;
    })
  | (PostBase & {
      kind: "image";
      content: string;
      imageUrl: string;
    });
