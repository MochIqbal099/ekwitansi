type IconProps = {
  className?: string;
};

/** Material Symbols "verified" */
export function VerifiedIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2 9.6 4.4 6.3 4l-.9 3.2-3 1.8 1.3 3L2.6 15l2.8 1.6.6 3.3 3.3-.4L12 22l2.7-2.5 3.3.4.6-3.3 2.8-1.6-1.7-3 1.3-3-3-1.8-.9-3.2-3.3.4L12 2Zm-1.1 13.9-3.6-3.6 1.4-1.4 2.2 2.2 5.4-5.4 1.4 1.4-6.8 6.8Z" />
    </svg>
  );
}

/** Material Symbols "content_copy" */
export function CopyIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z" />
    </svg>
  );
}

/** Material Symbols "print" */
export function PrintIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3Zm-2 11H7v-5h10v5Zm2-4a1 1 0 1 1 0-2 1 1 0 0 1 0 2ZM18 3H6v4h12V3Z" />
    </svg>
  );
}
