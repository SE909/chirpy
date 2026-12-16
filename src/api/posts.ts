import { apiFetch } from "./client";
import type { Post, User } from "../types";

export const postsKey = ["posts"] as const;

export function getPosts(signal: AbortSignal) {
  return apiFetch<Post[]>("/posts", { signal });
}

export function getCurrentUser(signal: AbortSignal) {
  return apiFetch<User>("/auth/me", { signal });
}

export function createPost(content: string) {
  return apiFetch<Post>("/posts", {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export function toggleLike(id: string) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(id)}/like`, { method: "POST" });
}

export function removePost(id: string) {
  return apiFetch<{ id: string }>(`/posts/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function editPost({ id, content }: { id: string; content: string }) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ content }),
  });
}

export function toggleFavorite(id: string) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(id)}/favorite`, { method: "POST" });
}
