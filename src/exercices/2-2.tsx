interface TodoItemProps {
  id: string;
  text: string;
  onDelete: (id: string) => void;
}

// Appeler onDelete pendant le rendu retournerait void à la place du handler.
export function TodoItem({ id, text, onDelete }: TodoItemProps) {
  return (
    <li>
      {text}
      <button type="button" onClick={() => onDelete(id)}>Supprimer</button>
    </li>
  );
}
