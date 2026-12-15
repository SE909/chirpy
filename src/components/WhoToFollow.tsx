
import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section className="who-to-follow">
      <h2>Qui suivre ?</h2>

      {users.map((user) => (
        <UserSuggestion key={user.id} user={user} />
      ))}
    </section>
  );
}
