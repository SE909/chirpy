
interface CharCountProps {
  text: string;
}

export function CharCount({ text }: CharCountProps) {
  return (
    <p>
      {text.length} {text.length > 1 ? "caractères" : "caractère"}
    </p>
  );
}
