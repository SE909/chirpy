import type { FormEvent } from "react";

// Un champ non contrôlé convient quand la valeur est lue à l'envoi.
export function Form() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log(data.get("content"));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Contenu
        <input name="content" />
      </label>
      <button type="submit">OK</button>
    </form>
  );
}
