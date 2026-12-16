import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";
import "./SuggestionList.css";

interface WhoToFollowProps {
  users: User[];
  followingIds: string[];
  onToggleFollow: (id: string) => void;
}

export function WhoToFollow({ users, followingIds, onToggleFollow }: WhoToFollowProps) {
  return (
    <section className="suggestions">
      <h2 className="suggestions__title">Qui suivre ?</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <UserSuggestion
            key={user.id}
            user={user}
            following={followingIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)}
          />
        ))}
      </ul>
    </section>
  );
}
