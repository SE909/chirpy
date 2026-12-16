import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost, editPost, postsKey, removePost, toggleFavorite, toggleLike } from "../api/posts";

function usePostMutation<T>(mutationFn: (input: T) => Promise<unknown>) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => client.invalidateQueries({ queryKey: postsKey }),
  });
}

export function useCreatePost() {
  return usePostMutation(createPost);
}

export function useToggleLike() {
  return usePostMutation(toggleLike);
}

export function useDeletePost() {
  return usePostMutation(removePost);
}

export function useEditPost() {
  return usePostMutation(editPost);
}

export function useToggleFavorite() {
  return usePostMutation(toggleFavorite);
}
