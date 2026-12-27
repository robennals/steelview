/** Under a slideshow card's chart or quotes that shows only some of them: how many, and that a click opens the rest. */
export function CardMore({ shown, total, noun }: { shown: number; total: number; noun: string }) {
  return (
    <p className="sv-card-more">
      {shown} of {total} {noun} · <span className="sv-card-more__all">See all</span>
    </p>
  );
}
