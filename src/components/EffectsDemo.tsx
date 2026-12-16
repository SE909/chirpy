import { usePostsEffect } from "../hooks/usePostsEffect";
import { Header } from "./Header";
import { Layout } from "./Layout";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./Feed.css";
import "./PostCard.css";

export function EffectsDemo() {
  const { posts, loading, error } = usePostsEffect();

  return (
    <Layout header={<Header followingCount={0} />} sidebar={null}>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error.message}</p>}
      <section className="feed" aria-label="Fil avec useEffect">
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <PostHeader author={post.author} createdAt={post.createdAt} />
            <PostBody content={post.content} />
          </article>
        ))}
      </section>
    </Layout>
  );
}
