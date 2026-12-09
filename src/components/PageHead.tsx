export function PageHead({ title, lede }: { title: string; lede?: string }) {
  return (
    <div className="phead">
      <div className="wrap narrow">
        <h1 className="h1">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </div>
  );
}
