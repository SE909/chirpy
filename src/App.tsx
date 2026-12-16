import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

const suggestedUsers = users.filter((user) => user.id !== currentUser.id);

function compareRecent(first: Post, second: Post) {
  return Date.parse(second.createdAt) - Date.parse(first.createdAt);
}

function comparePopular(first: Post, second: Post) {
  return second.likes - first.likes || compareRecent(first, second);
}

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  const trimmedQuery = query.trim();
  const searchText = trimmedQuery.toLowerCase();
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(searchText))
    .sort(sortMode === "popular" ? comparePopular : compareRecent);

  function toggleLike(postId: string) {
    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.likes + (post.likedByMe ? -1 : 1),
              likedByMe: !post.likedByMe,
            }
          : post,
      ),
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };

    setPosts((previous) => [newPost, ...previous]);
    setQuery("");
    setSortMode("recent");
  }

  function handleDelete(postId: string) {
    setPosts((previous) =>
      previous.filter((post) => post.id !== postId || post.author.id !== currentUser.id),
    );
  }

  function toggleFollow(userId: string) {
    setFollowingIds((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    );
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
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar
        query={query}
        sortMode={sortMode}
        onQueryChange={setQuery}
        onSortChange={setSortMode}
      />
      <Feed
        posts={visiblePosts}
        query={trimmedQuery}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export default App;
