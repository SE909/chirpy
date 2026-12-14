interface ButtonProps {
  label: string;
  variant: "primary" | "danger";
  onClick?: () => void;
}

export function Button({ label, variant, onClick }: ButtonProps) {
  return (
    <button className={`button button--${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}

export function TestButton() {
  return (
    <>
      <Button label="Valider" variant="primary" />
      <Button label="Supprimer" variant="danger" />
      <Button label="OK" variant="primary" />
    </>
  );
}