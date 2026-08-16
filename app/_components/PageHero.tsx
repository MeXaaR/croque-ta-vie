export function PageHero({ eyebrow, title, emphasis, text, image, alt, tone = "plum", compact = false, topTwoThirds = false, position = "center" }: { eyebrow: string; title: string; emphasis: string; text: string; image: string; alt: string; tone?: "plum" | "coral" | "sky" | "butter"; compact?: boolean; topTwoThirds?: boolean; position?: string }) {
  return (
    <section className={`page-hero page-hero-${tone}${compact ? " page-hero-compact" : ""}${topTwoThirds ? " page-hero-top-two-thirds" : ""}`}>
      <div className="page-hero-copy">
        <p className="eyebrow light"><span />{eyebrow}</p>
        <h1>{title}<br /><em>{emphasis}</em></h1>
        <p>{text}</p>
      </div>
      <figure><img src={image} alt={alt} style={{ objectPosition: position }} /></figure>
    </section>
  );
}
