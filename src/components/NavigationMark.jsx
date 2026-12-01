export default function NavigationMark({ className = '', 'aria-hidden': ariaHidden = true, ...props }) {
  return (
    <svg
      className={`navigation-mark ${className}`.trim()}
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      {...props}
    >
      <path
        className="navigation-mark__facet navigation-mark__facet--top"
        d="M15 6H43L33 16H5L15 6Z"
        fill="var(--navigation-mark-top, #D0EF8B)"
      />
      <path
        className="navigation-mark__facet navigation-mark__facet--middle"
        d="M5 16H16L43 32H32L5 16Z"
        fill="var(--navigation-mark-middle, #9280B7)"
      />
      <path
        className="navigation-mark__facet navigation-mark__facet--bottom"
        d="M15 32H43L33 42H5L15 32Z"
        fill="var(--navigation-mark-bottom, #DDD1F3)"
      />
    </svg>
  );
}
