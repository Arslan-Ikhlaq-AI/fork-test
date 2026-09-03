/**
 * Four thin bracket marks at the corners of a section — a small editorial
 * detail borrowed from print layout, used only on the dark band.
 */
export function CornerMarks({ className = "" }: { className?: string }) {
  const corner = "absolute size-3 border-brass/35";

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${corner} left-0 top-0 border-l border-t`} />
      <span className={`${corner} right-0 top-0 border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}
