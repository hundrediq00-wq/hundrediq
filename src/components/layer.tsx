type LayerProps = {
  /** The nav's colours on this layer: "light", or "light dark@0.2" to change on the way. */
  tone: string;
  entrance?: "slide" | "iris";
  /** Give the nav a background here, because words scroll under it. */
  solidNav?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** One sheet in the pile. */
export function Layer({ tone, entrance, solidNav, className = "", children }: LayerProps) {
  return (
    <div
      data-layer
      data-tone={tone}
      data-entrance={entrance}
      data-solid={solidNav || undefined}
      className={`layer ${className}`}
    >
      {children}
    </div>
  );
}

/** Where a 3D scene is drawn. Words go on top of it. */
export function SceneCanvas({ className = "" }: { className?: string }) {
  return (
    <canvas
      aria-hidden="true"
      className={`pointer-events-none absolute hidden motion:block ${className || "inset-0 size-full"}`}
    />
  );
}
