interface EmailFieldProps {
  onTrack: () => void;
}

export function EmailField({ onTrack }: EmailFieldProps) {
  return (
    <>
      <label htmlFor="email" className="label">
        Email
      </label>

      <input
        id="email"
        type="email"
        tabIndex={0}
        onClick={onTrack}
      />

      {/* Message d'aide */}
      <p style={{ color: "red", fontWeight: "bold" }}>
        Champ requis
      </p>
    </>
  );
}