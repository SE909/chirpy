
// Type représentant un utilisateur
export interface User {
  id: number;
  name: string;
  username: string;
  bio: string;
  avatarUrl: string;
}

// 1. Composant Avatar
interface UserAvatarProps {
  avatarUrl: string;
  name: string;
}

export function UserAvatar({ avatarUrl, name }: UserAvatarProps) {
  return (
    <img
      src={avatarUrl}
      alt={`Avatar de ${name}`}
      className="user-avatar"
    />
  );
}

// 2. Composant Informations utilisateur
interface UserInfoProps {
  user: User;
}

export function UserInfo({ user }: UserInfoProps) {
  return (
    <div className="user-info">
      <h2>{user.name}</h2>
      <p>@{user.username}</p>
      <p>{user.bio}</p>
    </div>
  );
}

// 3. Composant Actions
interface UserActionsProps {
  onFollow: () => void;
  onMessage: () => void;
}

export function UserActions({ onFollow, onMessage }: UserActionsProps) {
  return (
    <div className="user-actions">
      <button onClick={onFollow}>Suivre</button>
      <button onClick={onMessage}>Message</button>
    </div>
  );
}

// Carte utilisateur qui assemble les 3 composants
interface UserCardProps {
  user: User;
  onFollow: () => void;
  onMessage: () => void;
}

export function UserCard({ user, onFollow, onMessage }: UserCardProps) {
  return (
    <article className="user-card">
      <UserAvatar avatarUrl={user.avatarUrl} name={user.name} />
      <UserInfo user={user} />
      <UserActions onFollow={onFollow} onMessage={onMessage} />
    </article>
  );
}

// Exemple d'utilisation
export function TestUserCard() {
  const user: User = {
    id: 1,
    name: "Sara",
    username: "sara_dev",
    bio: "Étudiante en informatique",
    avatarUrl: "https://i.pravatar.cc/150",
  };

  const handleFollow = () => console.log("Utilisateur suivi");
  const handleMessage = () => console.log("Ouverture du message");

  return (
    <UserCard
      user={user}
      onFollow={handleFollow}
      onMessage={handleMessage}
    />
  );
}
