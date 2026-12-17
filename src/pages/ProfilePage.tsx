import { useParams } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { PostCard } from "../components/PostCard";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import "../components/Feed.css";

export function ProfilePage() {
  const { username } = useParams();
  const { user } = useAuth();
  const posts = usePosts();
  const name = username?.toLowerCase() ?? "";
  const authored = posts.data?.filter((post) => post.author.username.toLowerCase() === name) ?? [];
  const author = authored[0]?.author ?? (user?.username === name ? user : null);

  return (
    <Layout header={<Header />}>
      <section className="feed">
        <div>
          <h2>{author?.displayName ?? `@${name}`}</h2>
          {author && <p>@{author.username}</p>}
          {author?.bio && <p>{author.bio}</p>}
          {posts.data && (
            <p>{authored.length} publication(s) · {authored.reduce((sum, post) => sum + post.likes, 0)} mention(s) J'aime</p>
          )}
        </div>
        {posts.isPending && <p role="status">Chargement…</p>}
        {posts.error && <p role="alert">{posts.error.message}</p>}
        {posts.data && authored.length === 0 && <p>Aucun post pour l'instant.</p>}
        {authored.map((post) => <PostCard key={post.id} post={post} currentUserId={user?.id} />)}
      </section>
    </Layout>
  );
}
