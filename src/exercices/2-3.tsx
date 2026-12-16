import { useState } from "react";

export function LikeButton() {
  const [like, setLike] = useState({ count: 0, byMe: false });

  function toggle() {
    setLike((previous) => ({
      count: previous.count + (previous.byMe ? -1 : 1),
      byMe: !previous.byMe,
    }));
  }

  return (
    <button type="button" aria-pressed={like.byMe} onClick={toggle}>
      {like.byMe ? "♥" : "♡"} {like.count}
    </button>
  );
}
