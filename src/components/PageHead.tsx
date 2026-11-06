export default function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="section" style={{ paddingBottom: "1.5rem" }}>
      <div className="wrap">
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </section>
  );
}
