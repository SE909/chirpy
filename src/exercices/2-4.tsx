import { useState } from "react";
import type { Post } from "../types";

// Calculer les résultats à chaque rendu évite de copier les props dans l'état.
export function SearchablePosts({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const results = posts.filter((post) => post.content.includes(query));

  return (
    <>
      <label>
        Rechercher
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <ul>
        {results.map((post) => <li key={post.id}>{post.content}</li>)}
      </ul>
    </>
  );
}
