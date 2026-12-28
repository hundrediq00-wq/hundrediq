/** A headline whose words turn from their side to their face, like the ring. */
export function Turning({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="turning" style={{ "--i": i } as React.CSSProperties}>
        {word}
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
}
