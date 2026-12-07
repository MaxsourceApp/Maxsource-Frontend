export default function MegaMenuArrow({
  className,
  color = "#FE0000",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className ? `mega-menu__arrow ${className}` : "mega-menu__arrow"}
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0.600098 7.26667L7.26676 0.600006M7.26676 6.60001V0.600006H1.26676"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}
