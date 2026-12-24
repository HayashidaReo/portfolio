export function Arrow({
  direction = "diagonal",
}: {
  direction?: "diagonal" | "down" | "up" | "right";
}) {
  const angle = { diagonal: -45, down: 90, up: -90, right: 0 }[direction];
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path transform={`rotate(${angle} 12 12)`} d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}
