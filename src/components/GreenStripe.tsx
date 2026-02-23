/**
 * Tapered diagonal green lines between sections.
 * Each line is thick on one side and thin on the other,
 * alternating direction between the two green shades.
 */
export default function GreenStripe() {
  return (
    <div className="relative z-20 w-full overflow-hidden leading-[0]" style={{ marginTop: -1, marginBottom: -1 }}>
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: "clamp(18px, 2.5vw, 28px)" }}
      >
        {/* Line 1: thick left → thin right, light green */}
        <polygon points="0,0 1440,4 1440,6 0,8" fill="#5bba47" />
        {/* Line 2: thin left → thick right, dark green */}
        <polygon points="0,11 1440,9 1440,17 0,13" fill="#4a9e38" />
        {/* Line 3: thick left → thin right, light green */}
        <polygon points="0,20 1440,22 1440,24 0,28" fill="#5bba47" />
      </svg>
    </div>
  );
}
