type OverlayProps = {
  mix:
    | "normal"
    | "multiply"
    | "screen"
    | "overlay"
    | "darken"
    | "lighten"
    | "color-dodge"
    | "color-burn"
    | "hard-light"
    | "soft-light"
    | "difference"
    | "exclusion"
    | "hue"
    | "saturation"
    | "color"
    | "luminosity"
    | "plus-darker"
    | "plus-lighter";
  color: string;
};

export default function Overlay({ mix, color }: OverlayProps) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: mix, backgroundColor: color }}
    />
  );
}
