import type { ShapeKind } from "@/content/site";
import { Mark } from "./logo";

/* The parts of the mark before they become the mark, in its own measurements. */

const WIDTH = { "0": 300, "1": 78, "100": 732 } as const;

function Bar() {
  return <path d="M0 0H78V300H0Z" />;
}

function Ring({ cx }: { cx: number }) {
  return <circle cx={cx} cy="150" r="113" fill="none" stroke="currentColor" strokeWidth="74" />;
}

/** `className` sets the height of the one; the IQ hangs a little below it. */
export function Shape({ kind, className = "" }: { kind: ShapeKind; className?: string }) {
  if (kind === "IQ") {
    return (
      <span aria-hidden="true" className={`block ${className}`}>
        <Mark className="h-[108.67%] w-auto" />
      </span>
    );
  }
  return (
    <svg
      viewBox={`0 0 ${WIDTH[kind]} 300`}
      fill="currentColor"
      aria-hidden="true"
      className={`block w-auto overflow-visible ${className}`}
    >
      {kind === "0" && <Ring cx={150} />}
      {kind === "1" && <Bar />}
      {kind === "100" && (
        <>
          <Bar />
          <Ring cx={258} />
          <Ring cx={582} />
        </>
      )}
    </svg>
  );
}
