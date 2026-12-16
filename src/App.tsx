import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getCurrentUser } from "./api/posts";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { usePosts } from "./hooks/usePosts";

function App() {
  const posts = usePosts();
  const currentUser = useQuery({
    queryKey: ["currentUser"],
    queryFn: ({ signal }) => getCurrentUser(signal),
    enabled: Boolean(import.meta.env.VITE_DEV_TOKEN),
    retry: false,
  });

  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  const currentUserId = currentUser.data?.id;
  const allPosts = posts.data ?? [];
  const suggestedUsers = [...new Map(allPosts.map(({ author }) => [author.id, author])).values()]
    .filter((user) => user.id !== currentUserId);
  const trimmedQuery = query.trim();
  const searchText = trimmedQuery.toLowerCase();
  const visiblePosts = allPosts
    .filter((post) => !favoritesOnly || post.favoritedByMe)
    .filter((post) => post.content.toLowerCase().includes(searchText))
    .sort((a, b) => {
      const recent = Date.parse(b.createdAt) - Date.parse(a.createdAt);
      return sortMode === "popular" ? b.likes - a.likes || recent : recent;
    });

  function toggleFollow(userId: string) {
    setFollowingIds((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    );
  }

  function showNewPost() {
    setQuery("");
    setSortMode("recent");
    setFavoritesOnly(false);
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={
        <WhoToFollow
          users={suggestedUsers}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onPublished={showNewPost} />
      {currentUser.error && <p role="alert">Compte de développement : {currentUser.error.message}</p>}
      <FeedToolbar
        query={query}
        sortMode={sortMode}
        favoritesOnly={favoritesOnly}
        onQueryChange={setQuery}
        onSortChange={setSortMode}
        onToggleFavorites={() => setFavoritesOnly((previous) => !previous)}
      />
      {posts.isPending && <p role="status">Chargement…</p>}
      {posts.error && (
        <p role="alert">
          {posts.error.message}{" "}
          <button type="button" onClick={() => void posts.refetch()}>Réessayer</button>
        </p>
      )}
      {posts.data && (
        <Feed posts={visiblePosts} query={trimmedQuery} currentUserId={currentUserId}
          favoritesOnly={favoritesOnly} />
      )}
    </Layout>
  );
}

export default App;
