/** Splits text into masked words for GSAP reveals (parent gets data-split). */
export function Split({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden className="mask-line">
          <span className="w inline-block">{word}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}
