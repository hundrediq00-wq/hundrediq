/* The ring lying down, cut in two so that something can stand inside it.
   The back reaches one unit past the cut, so no seam shows. */

const BACK = "M0 61V60A200 60 0 0 1 400 60V61H344V60A144 43 0 0 0 56 60V61Z";
const FRONT = "M0 60A200 60 0 0 0 400 60H344A144 43 0 0 1 56 60Z";

export function AppRing({ half, className = "" }: { half: "back" | "front"; className?: string }) {
  return (
    <svg viewBox="0 0 400 120" aria-hidden="true" className={`fill-(--app) ${className}`}>
      <path d={half === "back" ? BACK : FRONT} />
    </svg>
  );
}
