import "./Header.css";

export function Header({ followingCount }: { followingCount: number }) {
  return (
    <header className="header">
      <span className="header__logo" aria-hidden="true">C</span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Partagez vos idées, échangez et découvrez.</p>
        <p className="header__tagline">
          Vous suivez {followingCount} {followingCount === 1 ? "compte" : "comptes"}
        </p>
      </div>
    </header>
  );
}