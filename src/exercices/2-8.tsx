import { useState } from "react";

interface CounterProps {
  value: number;
  onIncrement: () => void;
}

function Counter({ value, onIncrement }: CounterProps) {
  return <button type="button" onClick={onIncrement}>{value}</button>;
}

function Sum({ a, b }: { a: number; b: number }) {
  return <p>Somme {a + b}</p>;
}

export function Counters() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter value={a} onIncrement={() => setA((previous) => previous + 1)} />
      <Counter value={b} onIncrement={() => setB((previous) => previous + 1)} />
      <Sum a={a} b={b} />
    </>
  );
}
