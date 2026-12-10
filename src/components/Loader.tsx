/** First-visit loader. Server-rendered and animated by CSS only; the root bootstrap script decides whether it shows. */
export function Loader({ brand, tagline }: { brand: string; tagline: string }) {
  let n = 0;
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-inner">
        <span className="loader-brand">
          {brand.split(" ").map((word, w) => (
            <span className="loader-word" key={w}>
              {Array.from(word).map((ch) => (
                <span key={n} style={{ ["--i" as string]: n++ }}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className="loader-tag">{tagline}</span>
        <span className="loader-bar">
          <i />
        </span>
      </div>
    </div>
  );
}
