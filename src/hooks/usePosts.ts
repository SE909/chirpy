import { useQuery } from "@tanstack/react-query";
import { getPosts, postsKey } from "../api/posts";

export function usePosts() {
  return useQuery({ queryKey: postsKey, queryFn: ({ signal }) => getPosts(signal) });
}
