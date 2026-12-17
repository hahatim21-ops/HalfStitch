/** Chat-bubble-with-handset glyph used for WhatsApp links. */
export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" strokeLinejoin="round" />
      <path
        d="M9 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.6-2.4.3-2.3-.8-4.1-2.5-5-4.8-.3-.9-.1-1.8.3-2.3z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** HALFSTITCH mark: a circle, half solid, half stitched. */
export function HSMark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3 A13 13 0 0 0 16 29 Z" fill="currentColor" />
      <path d="M16 3 A13 13 0 0 1 16 29" fill="none" stroke="currentColor" strokeWidth="2.6" strokeDasharray="3.6 2.8" />
    </svg>
  );
}
