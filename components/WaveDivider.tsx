type WaveDividerProps = {
  flip?: boolean;
  className?: string;
};

/**
 * A simple two-layer wave shape used to transition between sections.
 * The `flip` prop mirrors it vertically for use at the bottom of a section.
 */
export default function WaveDivider({ flip = false, className = "" }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0,64 C240,120 480,8 720,40 C960,72 1200,112 1440,56 L1440,120 L0,120 Z"
          className="fill-ocean-100"
        />
        <path
          d="M0,88 C240,40 480,104 720,80 C960,56 1200,24 1440,72 L1440,120 L0,120 Z"
          className="fill-ocean-200/70"
        />
      </svg>
    </div>
  );
}
